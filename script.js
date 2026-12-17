const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');

let board, current, gameOver;
const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
]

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

function play(i, cell) {
    if (board[i] !== "" || gameOver) return;

    board[i] = current;
    cell.textContent = current;
    cell.classList.add(current === "X" ? "x" : "o");

    if (wins.some(w => w.every(k => board[k] === current))) {
        statusEl.textContent = "Winner: " + current+ " 🎉";
        gameOver = true;
    }
    else if (board.every(c => c !== "")) {
        statusEl.textContent = "Draw 🤝";
        gameOver = true;
    } else {
        current = current === "X" ? "O" : "X";
        statusEl.textContent = "Turn: " + current;
    }
}

resetBtn.addEventListener('click', startGame);
startGame();
