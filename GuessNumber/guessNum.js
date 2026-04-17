let secret = Math.floor(Math.random() * 100) + 1;

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let result = document.getElementById("result");

    if (guess === secret) {
        result.textContent = "Congratulations! You guessed the number!";
    }
    else if (guess < secret) {
        result.textContent = "Too low! Try again.";
    }
    else {
        result.textContent = "Too high! Try again.";
    }
}

function resetGame() {
    secret = Math.floor(Math.random() * 100) + 1;
    document.getElementById("guessInput").value = "";
    document.getElementById("result").textContent = "";
}