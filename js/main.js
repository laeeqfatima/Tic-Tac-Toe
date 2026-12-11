const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const boardEl = document.getElementById("board");
const cells = Array.from(boardEl.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawEl = document.getElementById("score-draw");
const newGameBtn = document.getElementById("new-game");
const resetScoreBtn = document.getElementById("reset-score");

let board = Array(9).fill(null);
let xTurn = true;
let score = {X:0, O:0, draw: 0};

function findWinner(b) {
    for(const lines of LINES) {
        const[a,c,d] = lines;
        const[v] = b[a];
        if (v && v === b[c] && v === b[d]) return { player: v, line };
  }
  return null;
}

function render() {
    const win  = findWinner(board);
    const full = board.every(Boolean);

    cells.forEach((cell, i) => {
        const v = board[i];
    cell.textContent = v || "";
    cell.classList.toggle("is-x", v === "X");
    cell.classList.toggle("is-o", v === "O");
    cell.classList.toggle("winner", !!win && win.line.includes(i));
    cell.disabled = !!v || !!win || full;
    cell.setAttribute(
      "aria-label",
      `Square ${i + 1}${v ? `, ${v}` : ""}`
    );
  });
if (win) {
    statusEl.textContent = `${win.player} wins!`;
  } else if (full) {
    statusEl.textContent = "It's a draw";
  } else {
    statusEl.textContent = `${xTurn ? "X" : "O"}'s turn`;
  }
  statusEl.classList.toggle("is-o", !xTurn && !win && !full);

  scoreXEl.textContent = score.X;
  scoreOEl.textContent = score.O;
  scoreDrawEl.textContent = score.draw;

}


function play(i) {
  const win = findWinner(board);
  if (board[i] || win || board.every(Boolean)) return;

  board[i] = xTurn ? "X" : "O";
  xTurn = !xTurn;

  const after = findWinner(board);
  if (after) score[after.player] += 1;
  else if (board.every(Boolean)) score.draw += 1;

  render();
}

function newGame() {
  board = Array(9).fill(null);
  xTurn = true;
  render();
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => play(Number(cell.dataset.index)));
});

newGameBtn.addEventListener("click", newGame);

resetScoreBtn.addEventListener("click", () => {
  score = { X: 0, O: 0, draw: 0 };
  render();
});



 