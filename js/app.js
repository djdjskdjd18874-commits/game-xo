 const board = document.getElementById("board");
const status = document.getElementById("status");
const cells = Array.from(document.querySelectorAll(".cell"));
let currentPlayer = "X";
let gameActive = true;
let gameState = Array(9).fill("");

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || gameState[index] !== "") return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  const winner = checkWinner();
  if (winner) {
    status.textContent = `اللاعب ${currentPlayer} فاز!`;
    highlightWinner(winner);
    gameActive = false;
  } else if (!gameState.includes("")) {
    status.textContent = "تعادل!";
    
    
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.textContent = `الدور علي: ${currentPlayer}`;
  }
}

function checkWinner() {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      return pattern;
    }
  }
  return null;
}

function highlightWinner(pattern) {
  pattern.forEach(i => {
    cells[i].classList.add("winning");
    

  });
}

function resetGame() {
  gameState = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  status.textContent = `الدور على: ${currentPlayer}`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winning");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
