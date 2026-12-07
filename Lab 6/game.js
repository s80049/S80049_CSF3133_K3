
// Declare variables to store scores and game results.
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];
let gameStarted = false;
let roundNumber = 0;

// Function to start the game.
function startGame() {
    let name = document.getElementById("playerName").value.trim();

    // Check whether the player entered a name.
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML =
        "Game started: " + new Date();
}

// Function to generate the computer's random choice.
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

// Function to play one round.
function playRound(playerChoice) {

    // Check whether the game has started.
    if (gameStarted === false) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let result;

    // Determine the winner.
    if (playerChoice === computerChoice) {
        result = "Draw";
    }
    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "Win";
    }
    else {
        result = "Lose";
    }

    // Change the images according to the choices.
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Update the choice labels.
    document.getElementById("playerChoiceLabel").innerHTML =
        playerChoice.toUpperCase();

    document.getElementById("computerChoiceLabel").innerHTML =
        computerChoice.toUpperCase();

    // Display the result and change its colour.
    let resultElement = document.getElementById("result");

    if (result === "Win") {
        resultElement.innerHTML = "You Win!";
        resultElement.style.color = "green";
        wins++;
    }
    else if (result === "Lose") {
        resultElement.innerHTML = "You Lose!";
        resultElement.style.color = "red";
        losses++;
    }
    else {
        resultElement.innerHTML = "It's a Draw!";
        resultElement.style.color = "grey";
        draws++;
    }

    // Update the scoreboard.
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store the result in the array.
    results.push(result);
    roundNumber++;

    // Add the round details into the history table.
    document.getElementById("historyBody").innerHTML +=
        "<tr><td>" + roundNumber + "</td><td>" +
        playerChoice + "</td><td>" +
        computerChoice + "</td><td>" +
        result + "</td></tr>";

    // Clear the previous summary.
    document.getElementById("summary").innerHTML = "";
}

// Function to display the game summary.
function showSummary() {
    let winCount = 0;

    // Count the number of wins using a for loop.
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    let totalRounds = results.length;
    let percentage = 0;

    // Calculate the win percentage.
    if (totalRounds > 0) {
        percentage = Math.round((winCount / totalRounds) * 100);
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%.";
}

// Function to reset the game.
function resetGame() {

    // Reset all scores and variables.
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];
    roundNumber = 0;

    // Reset the scoreboard.
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear the history table.
    document.getElementById("historyBody").innerHTML = "";

    // Clear the result and summary messages.
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").style.color = "";
    document.getElementById("summary").innerHTML = "";

    // Restore the default images.
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";

    document.getElementById("playerChoiceLabel").innerHTML = "ROCK";
    document.getElementById("computerChoiceLabel").innerHTML = "ROCK";
}
