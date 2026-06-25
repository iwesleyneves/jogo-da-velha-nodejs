# 🕹️ Jogo da Velha Multiplayer (Node.js & WebSockets)

Um jogo da velha clássico em tempo real projetado para dois jogadores conectados simultaneamente em rede local ou internet por meio de WebSockets. 

Esta aplicação conta com sincronização instantânea de jogadas, controle robusto de turnos, prevenção de cliques indesejados pós-partida, placar dinâmico e tratamento automático de desconexão.

---

## 🛠️ Tecnologias e Ferramentas Utilizadas

O projeto foi construído utilizando tecnologias nativas da web moderna com o mínimo de dependências externas para garantir excelente performance e facilidade de deploy:

- **Backend (Servidor):**
  - [Node.js](https://nodejs.org/) — Plataforma de desenvolvimento.
  - [Express](https://expressjs.com/) — Framework web minimalista para servir os arquivos estáticos do jogo.
  - [ws (WebSockets)](https://github.com/websockets/ws) — Biblioteca para comunicação bi-direcional em tempo real de baixa latência.

- **Frontend (Cliente):**
  - **HTML5** — Estruturação semântica dos elementos da tela.
  - **Vanilla CSS (CSS3)** — Estilização moderna e responsiva com animações fluidas e efeitos de vitória (efeito de estrelas e confetes dinâmicos).
  - **Vanilla JavaScript (ES6)** — Lógica de renderização dinâmica do tabuleiro, controle de interface e integração cliente-servidor via WebSockets.

---

## 🚀 Funcionalidades Principais

- **Sincronização em Tempo Real:** As jogadas de um jogador aparecem na tela do outro instantaneamente.
- **Tratamento de Desconexão (Slots Livres):** Se um jogador sair, seu slot de conexão é liberado. O jogador que ficou é notificado e o tabuleiro reseta para aguardar um novo oponente.
- **Validação de Turnos Rigorosa:** Bloqueio inteligente que impede um jogador de fazer movimentos na vez do adversário ou em posições já ocupadas.
- **Prevenção de Cliques Pós-Vitória:** Uma vez definida a vitória ou o empate, o tabuleiro bloqueia novas jogadas, evitando alteração indesejada da pontuação.
- **Placar Persistente:** Pontuação acumulada por sessão atualizada na tela a cada rodada.

---

## 💻 Como Rodar a Aplicação Localmente

Siga o passo a passo abaixo para clonar e rodar o projeto na sua máquina local:

### 📋 Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) (versão 16 ou superior recomendada) e o [Git](https://git-scm.com/) instalados em sua máquina.

### 🔧 Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/iwesleyneves/jogo-da-velha-nodejs.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd jogo-da-velha-nodejs
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor:**
   ```bash
   npm start
   ```
   *Ou execute diretamente:*
   ```bash
   node server.js
   ```

5. **Acesse o jogo:**
   Abra dois navegadores (ou um navegador normal e uma janela anônima) e acesse:
   ```text
   http://localhost:3000
   ```

---

## 📝 Licença
Este projeto é de uso livre sob a licença [ISC](https://opensource.org/licenses/ISC).
