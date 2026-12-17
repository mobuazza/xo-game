const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');

let board, current, gameOver;

function startGame() {
    board = Array(9).fill("");
    current = "X";
    gameOver = false;
    statusEl.textContent = "Turn: X";
    boardEl.innerHTML = "";
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = "cell";
        cell.addEventListener('click', () => play(i, cell));
        boardEl.appendChild(cell);
    }
}

startGame();
