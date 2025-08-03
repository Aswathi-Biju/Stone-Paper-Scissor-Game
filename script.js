const choices = ["rock", "paper", "scissors"];
let scores = { won: 0, lost: 0, draw: 0 };
let winningScore = 3;
let soundEnabled = true;

const startPage = document.getElementById("startPage");
const scorePage = document.getElementById("scorePage");
const gamePage = document.getElementById("gamePage");
const gameOverPage = document.getElementById("gameOverPage");

const bgMusic = document.getElementById("bgMusic");
const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");

const soundToggleBtn = document.getElementById("soundToggleBtn");

document.getElementById("startBtn").addEventListener("click", () => {
    startPage.classList.add("hidden");
    scorePage.classList.remove("hidden");
    if (soundEnabled) {
        bgMusic.volume = 0.3;
        bgMusic.play();
    }
});

document.querySelectorAll("#scorePage .options button").forEach(btn => {
    btn.addEventListener("click", () => {
        winningScore = parseInt(btn.dataset.score);
        scorePage.classList.add("hidden");
        gamePage.classList.remove("hidden");
        resetGame();
    });
});

document.querySelectorAll("#gamePage .options button").forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice);
    });
});

function playGame(playerChoice) {
    const playerHand = document.getElementById("playerHand");
    const computerHand = document.getElementById("computerHand");
    const aiChoice = choices[Math.floor(Math.random() * 3)];

    playerHand.textContent = "✊";
    computerHand.textContent = "✊";

    playerHand.classList.add("shakePlayer");
    computerHand.classList.add("shakeComputer");

    setTimeout(() => {
        playerHand.classList.remove("shakePlayer");
        computerHand.classList.remove("shakeComputer");

        playerHand.textContent = getHandEmoji(playerChoice);
        computerHand.textContent = getHandEmoji(aiChoice);

        determineWinner(playerChoice, aiChoice);

        if (scores.won === winningScore || scores.lost === winningScore) {
            gamePage.classList.add("hidden");
            gameOverPage.classList.remove("hidden");
            document.getElementById("finalResult").textContent =
                scores.won === winningScore ? "🎉 You Won the Match!" : "😢 Computer Won the Match!";
            bgMusic.pause();
            bgMusic.currentTime = 0;
        }
    }, 800); 
}


function getHandEmoji(choice) {
    if (choice === "rock") return "✊";
    if (choice === "paper") return "✋";
    return "✌️";
}

function determineWinner(player, ai) {
    let result = "";
    if (player === ai) {
        result = "🤝 It's a Draw!";
        scores.draw++;
    } else if (
        (player === "rock" && ai === "scissors") ||
        (player === "paper" && ai === "rock") ||
        (player === "scissors" && ai === "paper")
    ) {
        result = "🎉 You Won!";
        scores.won++;
        if (soundEnabled) {
            winSound.currentTime = 0;
            winSound.play();
        }
    } else {
        result = "😢 You Lost!";
        scores.lost++;
        if (soundEnabled) {
            loseSound.currentTime = 0;
            loseSound.play();
        }
    }
    document.getElementById("result").textContent = result;
    document.getElementById("won").textContent = scores.won;
    document.getElementById("lost").textContent = scores.lost;
    document.getElementById("draw").textContent = scores.draw;
}

function resetGame() {
    scores = { won: 0, lost: 0, draw: 0 };
    document.getElementById("won").textContent = 0;
    document.getElementById("lost").textContent = 0;
    document.getElementById("draw").textContent = 0;
    document.getElementById("result").textContent = "";
    document.getElementById("playerHand").textContent = "✊";
    document.getElementById("computerHand").textContent = "✊";
}

document.getElementById("restartBtn").addEventListener("click", () => {
    gameOverPage.classList.add("hidden");
    scorePage.classList.remove("hidden");
    if (soundEnabled) {
        bgMusic.play();
    }
});

soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.textContent = soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
    if (!soundEnabled) {
        bgMusic.pause();
    } else {
        bgMusic.play();
    }
});
