const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-btn");
const restartButton = document.getElementById("restart-btn");
const messageElement = document.getElementById("message");
const attemptCountElement = document.getElementById("attempt-count");

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

let secretNumber = generateSecretNumber();
let attempts = 0;
let gameOver = false;

function generateSecretNumber() {
  return Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;
}

function showMessage(text, type) {
  messageElement.textContent = text;
  messageElement.className = "message " + type;
  messageElement.classList.remove("pop");
  void messageElement.offsetWidth;
  messageElement.classList.add("pop");
}

function updateAttempts() {
  attemptCountElement.textContent = String(attempts);
}

function setGameOverState(isOver) {
  gameOver = isOver;
  guessInput.disabled = isOver;
  guessButton.disabled = isOver;
}

function getValidationError(value) {
  if (value === "") {
    return "Please enter a number between 1 and 100.";
  }

  const number = Number(value);

  if (!Number.isFinite(number) || !Number.isInteger(number)) {
    return "Please enter a valid whole number.";
  }

  if (number < MIN_NUMBER || number > MAX_NUMBER) {
    return "Your guess must be between 1 and 100.";
  }

  return "";
}

function handleGuess() {
  if (gameOver) {
    return;
  }

  const value = guessInput.value.trim();
  const validationError = getValidationError(value);

  if (validationError) {
    showMessage(validationError, "error");
    guessInput.focus();
    return;
  }

  const guess = Number(value);
  attempts += 1;
  updateAttempts();

  if (guess === secretNumber) {
    const attemptLabel = attempts === 1 ? "attempt" : "attempts";
    showMessage(
      "Correct! You guessed the number " + secretNumber + " in " + attempts + " " + attemptLabel + ".",
      "success"
    );
    setGameOverState(true);
    return;
  }

  if (guess > secretNumber) {
    showMessage("Too High! Try a Lower Number.", "high");
  } else {
    showMessage("Too Low! Try a Higher Number.", "low");
  }

  guessInput.value = "";
  guessInput.focus();
}

function resetGame() {
  secretNumber = generateSecretNumber();
  attempts = 0;
  updateAttempts();
  setGameOverState(false);
  guessInput.value = "";
  showMessage("New game started! Make your first guess.", "");
  guessInput.focus();
}

guessButton.addEventListener("click", handleGuess);

guessInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleGuess();
  }
});

restartButton.addEventListener("click", resetGame);

guessInput.focus();
