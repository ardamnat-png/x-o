const boardEl = document.getElementById("board");
const statusText = document.getElementById("status");
const modeScreen = document.getElementById("modeScreen");
const gameScreen = document.getElementById("gameScreen");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameMode = "ai";
let gameOver = false;

const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function setMode(mode) {
    gameMode = mode;
    modeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    createBoard();
}

function createBoard() {
    boardEl.innerHTML = "";
    board.forEach((_, i) => {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.onclick = () => move(i);
        boardEl.appendChild(cell);
    });
}

function move(i) {
    if (board[i] || gameOver) return;

    board[i] = currentPlayer;
    updateBoard();

    if (checkEnd()) return;

    if (gameMode === "friend") {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `دور اللاعب ${currentPlayer}`;
    } else {
        statusText.textContent = "الذكاء الاصطناعي يفكر...";
        setTimeout(aiMove, 400);
    }
}

function aiMove() {
    let empty = board.map((v, i) => v ? null : i).filter(v => v !== null);
    let move = empty[Math.floor(Math.random() * empty.length)];
    board[move] = "O";
    updateBoard();
    checkEnd();
}

function updateBoard() {
    document.querySelectorAll(".cell").forEach((c, i) => {
        c.textContent = board[i];
        c.classList.remove("X", "O");
        if (board[i]) c.classList.add(board[i]);
    });
}

function checkEnd() {
    for (let combo of wins) {
        if (combo.every(i => board[i] === currentPlayer)) {
            statusText.textContent = `🎉 اللاعب ${currentPlayer} فاز`;
            combo.forEach(i =>
                document.querySelectorAll(".cell")[i].classList.add("winner")
            );
            gameOver = true;
            return true;
        }
    }

    if (!board.includes(null)) {
        statusText.textContent = "😐 تعادل";
        gameOver = true;
        return true;
    }
    return false;
}

function restartGame() {
    board = Array(9).fill(null);
    currentPlayer = "X";
    gameOver = false;
    statusText.textContent = "دور اللاعب X";
    createBoard();
}

