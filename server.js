const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static("public"));

let players = [null, null];
let names = ["Jogador 1", "Jogador 2"];
let scores = [0, 0];
let board = Array(9).fill(null);
let currentTurn = 0;

function broadcast(data) {
  players.forEach(p => {
    if (p && p.readyState === WebSocket.OPEN) {
      p.send(JSON.stringify(data));
    }
  });
}

function checkWinner() {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (const [a,b,c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] === "X" ? 0 : 1;
    }
  }

  if (board.every(cell => cell !== null)) return -1; // empate

  return null;
}

function updateGame(winner = null) {
  broadcast({
    type: "update",
    board,
    turn: currentTurn,
    names,
    scores,
    winner
  });
}

wss.on("connection", (ws) => {
  const playerIndex = players.findIndex(p => p === null);
  if (playerIndex === -1) {
    ws.send(JSON.stringify({ type: "error", message: "Sala cheia!" }));
    ws.close();
    return;
  }

  players[playerIndex] = ws;
  ws.send(JSON.stringify({ type: "init", player: playerIndex }));

  ws.on("message", (msg) => {
    const data = JSON.parse(msg);

    if (data.type === "setName") {
      names[playerIndex] = data.name;
      updateGame();
    }

    if (data.type === "move" && playerIndex === currentTurn) {
      if (checkWinner() !== null) return;
      if (!board[data.index]) {
        board[data.index] = currentTurn === 0 ? "X" : "O";
        const winner = checkWinner();

        if (winner === 0 || winner === 1) {
          scores[winner]++;
        }

        currentTurn = (winner === null) ? 1 - currentTurn : 0;
        updateGame(winner);
      }
    }

    if (data.type === "restart") {
      board = Array(9).fill(null);
      currentTurn = 0;
      updateGame();
    }
  });

  ws.on("close", () => {
    const idx = players.indexOf(ws);
    if (idx !== -1) {
      players[idx] = null;
      names[idx] = `Jogador ${idx + 1}`;
      scores[idx] = 0;
    }
    board = Array(9).fill(null);
    currentTurn = 0;
    updateGame();
  });
});

server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
