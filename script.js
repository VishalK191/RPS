function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3)
    if (randomNumber === 0) return "rock"
    else if (randomNumber === 1) return "paper"
    else return "scissors"
}

function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, scissors): ")
    return choice.toLowerCase()
}
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, compChoice) {
    if (humanChoice === compChoice) {
        console.log("It's a tie! Both chose " + humanChoice);
    }
    else if (
        (humanChoice === 'rock' && compChoice === 'scissors') ||
        (humanChoice === 'scissors' && compChoice === 'paper') ||
        (humanChoice === 'paper' && compChoice === 'rock')
    ) {
        console.log("You win! " + humanChoice + " beats " + compChoice);
        humanScore++;
    }
    else {
        console.log("You lose! " + compChoice + " beats " + humanChoice);
        computerScore++;
    }

    console.log("Score - You: " + humanScore + ", Computer: " + computerScore);
}
playGame();
function playGame() {
    humanScore = 0;
    computerScore = 0;

    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game.");
    } else if (computerScore > humanScore) {
        console.log("Sorry, you lost the game. Better luck next time!");
    } else {
        console.log("It's a tie game!");
    }
}