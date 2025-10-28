const cells = document.querySelectorAll(".cell");
const titleHeader = document.getElementById("titleHeader");
const restartBtn = document.getElementById("restart");
const xPlayerEl = document.getElementById("xPlayerDisplay");
const oPlayerEl = document.getElementById("oPlayerDisplay");

let currentPlayer = "X";
const board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

function checkWinner() {
    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for (let pattern of winningConditions) {
        let [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");
            titleHeader.textContent = `${currentPlayer} Menang!`;
            gameOver = true;
            return;
        }
    }
    if (!board.includes("") && !gameOver) {
        titleHeader.textContent = "Seri!";
        gameOver = true;
    }
}

function handleClick(e) {
    const index = Array.from(cells).indexOf(e.target);

    if (board[index] !== "" || gameOver) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    checkWinner();

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (currentPlayer === "O" && !gameOver) {
        xPlayerEl.classList.remove("change-player");
        oPlayerEl.classList.add("change-player");
    } else if (currentPlayer === "X" && !gameOver) {
        oPlayerEl.classList.remove("change-player");
        xPlayerEl.classList.add("change-player");
    } 
    console.log(currentPlayer === "X" ? "O" : "X");
    if (!gameOver) {
        titleHeader.textContent = `Giliran ${currentPlayer}`;
    }
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

restartBtn.addEventListener("click", e => {
    board.fill("");
    gameOver = false;
    currentPlayer = "X";
    titleHeader.textContent = "Pilih";
    xPlayerEl.classList.remove("change-player");
    oPlayerEl.classList.remove("change-player");
    cells.forEach(cell => {
        cell.classList.remove("win");
        cell.textContent = "";
    });
});
