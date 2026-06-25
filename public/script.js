const socket = new WebSocket(`ws://${location.host}`);
const boardDiv = document.getElementById("board");
const statusDiv = document.getElementById("status");
const scoreDiv = document.getElementById("score");
const nameInput = document.getElementById("nameInput");
const gameUI = document.getElementById("gameUI");

let board = Array(9).fill(null);
let player = null;
let currentTurn = 0;
let names = ["Jogador 1", "Jogador 2"];
let scores = [0, 0];
let symbol = "";
let winner = null;

function render() {
  boardDiv.innerHTML = "";
  board.forEach((cell, i) => {
    const cellDiv = document.createElement("div");
    cellDiv.className = "cell";
    cellDiv.textContent = cell || "";
    if (cell === null && player === currentTurn && winner === null) {
      cellDiv.addEventListener("click", () => makeMove(i));
    }
    boardDiv.appendChild(cellDiv);
  });

  scoreDiv.textContent = `${names[0]} (X): ${scores[0]} vs ${names[1]} (O): ${scores[1]}`;
}

function sendName() {
  if (nameInput.value.trim() !== "") {
    socket.send(JSON.stringify({ type: "setName", name: nameInput.value }));
    gameUI.style.display = "block";
    nameInput.parentElement.style.display = "none";
  }
}

function makeMove(index) {
  if (board[index] || player !== currentTurn) return;
  socket.send(JSON.stringify({ type: "move", index }));
}

function restartGame() {
  socket.send(JSON.stringify({ type: "restart" }));
}

socket.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);

  if (msg.type === "init") {
    player = msg.player;
    symbol = player === 0 ? "X" : "O";
    statusDiv.textContent = `Você é ${symbol}`;
  }

  if (msg.type === "update") {
    board = msg.board;
    currentTurn = msg.turn;
    names = msg.names;
    scores = msg.scores;
    winner = msg.winner;
    render();

    if (msg.winner !== null) {
        if (msg.winner === -1) {
          statusDiv.textContent = "Empate!";
        } else {
          const won = msg.winner === player;
          statusDiv.textContent = won
            ? `🎉 Você venceu, ${names[player]}!`
            : `😞 ${names[msg.winner]} venceu!`;
      
          if (won) { triggerVictoryEffect();
            launchConfetti();
          }
        }
      } else {
        statusDiv.textContent = `Vez de ${names[currentTurn]}`;
      }
      
  }

  function triggerVictoryEffect() {
    const effect = document.getElementById("victoryEffect");
    for (let i = 0; i < 30; i++) {
      const star = document.createElement("div");
      star.className = "victory-star";
      star.textContent = "✨";
      star.style.left = Math.random() * 100 + "vw";
      star.style.top = "80vh";
      star.style.animationDuration = (0.8 + Math.random() * 0.5) + "s";
      effect.appendChild(star);
      setTimeout(() => effect.removeChild(star), 1500);
    }
  }

  function launchConfetti() {
    const effect = document.getElementById("victoryEffect");
    const colors = ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db", "#9b59b6", "#fff"];
    
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = 2 + Math.random() + "s";
      confetti.style.width = confetti.style.height = 6 + Math.random() * 8 + "px";
      effect.appendChild(confetti);
      setTimeout(() => effect.removeChild(confetti), 2500);
    }
  }  
  
});
