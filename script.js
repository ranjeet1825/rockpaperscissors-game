// GAME VARIABLES

let playerName = "Student";
let playerScore = 0;
let computerScore = 0;
let timeLeft = 5;
let timerInterval = null;
let roundFinished = true;
let gameOver = false;

const choices = ["rock", "paper", "scissors"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// HTML ELEMENTS

const startScreen = document.getElementById("startScreen");
const endScreen = document.getElementById("endScreen");

const nameInput = document.getElementById("nameInput");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");

const studentNameElement = document.getElementById("studentName");
const playerLabel = document.getElementById("playerLabel");

const timerElement = document.getElementById("timer");
const messageElement = document.getElementById("message");
const resultElement = document.getElementById("result");

const playerMoveElement = document.getElementById("playerMove");
const computerMoveElement = document.getElementById("computerMove");

const nextBtn = document.getElementById("nextBtn");
const effectContainer = document.getElementById("effects");

const choiceButtons = document.querySelectorAll(".choice");
const audienceStudents = document.querySelectorAll(".student");


// INITIAL STATE

choiceButtons.forEach(button => {
    button.disabled = true;
});

nextBtn.disabled = true;


// START GAME

startBtn.addEventListener("click", startGame);

nameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        startGame();
    }
});

function startGame() {

    playerName = nameInput.value.trim();

    if (playerName === "") {
        alert("Please enter your name!");
        nameInput.focus();
        return;
    }

    playerScore = 0;
    computerScore = 0;
    gameOver = false;

    studentNameElement.textContent = "👨‍🎓 " + playerName;
    playerLabel.textContent = "👨‍🎓 " + playerName;

    updateScore();

    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");

    startRound();
}


// START EACH ROUND

function startRound() {

    if (gameOver) return;

    roundFinished = false;
    timeLeft = 5;

    timerElement.textContent = "⏳ " + timeLeft;
    timerElement.classList.remove("danger");

    messageElement.textContent = "Choose your move!";
    resultElement.textContent = "";
    resultElement.className = "result";

    playerMoveElement.textContent = "❔";
    computerMoveElement.textContent = "❔";

    nextBtn.disabled = true;

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        timeLeft--;

        timerElement.textContent = "⏳ " + timeLeft;

        if (timeLeft <= 2) {
            timerElement.classList.add("danger");
        }

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            if (!roundFinished) {
                timeExpired();
            }
        }

    }, 1000);
}


// PLAYER CHOICE

choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const playerChoice = button.dataset.choice;

        playRound(playerChoice);

    });

});


// GAME LOGIC

function playRound(playerChoice) {

    if (roundFinished || gameOver) return;

    roundFinished = true;

    clearInterval(timerInterval);

    disableChoices();

    const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    playerMoveElement.textContent = emojis[playerChoice];

    computerMoveElement.textContent = emojis[computerChoice];

    messageElement.textContent =
        playerName + " vs Computer!";

    let outcome = "";

    // DRAW

    if (playerChoice === computerChoice) {

        outcome = "draw";

        resultElement.textContent = "🤝 It's a Draw!";

        resultElement.classList.add("draw");

    }

    // PLAYER WINS

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {

        outcome = "win";

        playerScore++;

        resultElement.textContent = "🎉 You Win! Excellent!";

        resultElement.classList.add("win");

        celebrateWin();

    }

    // COMPUTER WINS

    else {

        outcome = "lose";

        computerScore++;

        resultElement.textContent = "😂 Computer Wins!";

        resultElement.classList.add("lose");

        celebrateLoss();

    }

    updateScore();

    if (playerScore >= 10 || computerScore >= 10) {

        gameOver = true;

        nextBtn.disabled = true;

        setTimeout(showFinalResult, 1200);

    } else {

        nextBtn.disabled = false;

        messageElement.textContent =
            "Round completed! Ready for the next round?";

    }
}


// TIME EXPIRED

function timeExpired() {

    roundFinished = true;

    disableChoices();

    computerScore++;

    computerMoveElement.textContent = "⏰";
    playerMoveElement.textContent = "❌";

    messageElement.textContent = "Time is up!";

    resultElement.textContent =
        "😅 Too Slow! Computer gets 1 point!";

    resultElement.className = "result lose";

    updateScore();

    celebrateLoss();

    if (computerScore >= 10) {

        gameOver = true;

        nextBtn.disabled = true;

        setTimeout(showFinalResult, 1200);

    } else {

        nextBtn.disabled = false;

    }
}


// DISABLE CHOICES

function disableChoices() {

    choiceButtons.forEach(button => {
        button.disabled = true;
    });

}


// UPDATE SCOREBOARD

function updateScore() {

    playerScoreElement.textContent = playerScore;

    computerScoreElement.textContent = computerScore;

    playerScoreElement.classList.remove("updated");
    computerScoreElement.classList.remove("updated");

    void playerScoreElement.offsetWidth;

    playerScoreElement.classList.add("updated");
    computerScoreElement.classList.add("updated");

}


// NEXT ROUND

nextBtn.addEventListener("click", () => {

    if (!gameOver && roundFinished) {
        startRound();
    }

});


// AUDIENCE REACTION

function audienceReaction(type) {

    audienceStudents.forEach(student => {

        student.classList.remove("react");

        student.textContent = type === "win" ? "👏" :
                              type === "lose" ? "😂" : "😮";

        student.classList.add("react");

    });

    setTimeout(() => {

        audienceStudents.forEach((student, index) => {

            student.classList.remove("react");

            const original = ["👦", "👧", "👦🏻", "👧🏻",
                              "👦🏽", "👧🏽", "👦"];

            student.textContent = original[index];

        });

    }, 2500);

}


// WINNING CELEBRATION

function celebrateWin() {

    audienceReaction("win");

    createEffects(["🍎", "🎉", "🎊", "⭐", "✨", "🎆"]);

}


// LOSING CELEBRATION

function celebrateLoss() {

    audienceReaction("lose");

    createEffects(["😂", "💨", "🤣"]);

    showClone();

}


// CREATE FALLING EFFECTS

function createEffects(items) {

    for (let i = 0; i < 22; i++) {

        const element = document.createElement("div");

        element.className = "falling";

        element.textContent =
            items[Math.floor(Math.random() * items.length)];

        element.style.left = Math.random() * 100 + "%";

        element.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        element.style.animationDelay =
            Math.random() * 0.8 + "s";

        effectContainer.appendChild(element);

        setTimeout(() => {
            element.remove();
        }, 5000);

    }

}


// FUNNY COMPUTER CLONE

function showClone() {

    const clone = document.createElement("div");

    clone.className = "clone";

    clone.innerHTML = "🤖";

    clone.title = "Haha! Computer wins!";

    effectContainer.appendChild(clone);

    setTimeout(() => {
        clone.remove();
    }, 2500);

}


// FINAL RESULT

function showFinalResult() {

    clearInterval(timerInterval);

    gameOver = true;

    endScreen.classList.remove("hidden");

    if (playerScore >= 10) {

        document.getElementById("finalTitle").textContent =
            "🏆 CLASSROOM CHAMPION!";

        document.getElementById("finalMessage").textContent =
            "Congratulations " + playerName +
            "! You defeated the computer! 🎉";

        createEffects(["🍎", "🎆", "🎊", "🏆", "✨"]);

    } else {

        document.getElementById("finalTitle").textContent =
            "🤖 COMPUTER WINS!";

        document.getElementById("finalMessage").textContent =
            "Oops! The computer defeated you! Better luck next time!";

        showClone();

    }

    document.getElementById("finalScore").textContent =
        playerName + ": " + playerScore +
        " | Computer: " + computerScore;

}


// RESTART GAME

restartBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    playerScore = 0;
    computerScore = 0;
    gameOver = false;
    roundFinished = true;

    endScreen.classList.add("hidden");

    effectContainer.innerHTML = "";

    updateScore();

    startRound();

});