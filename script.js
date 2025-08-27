let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3)
    return ["rock", "paper", "scissor"][choice];
}

function getHumanChoice() {
    return prompt("Enter your move!", "rock");
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice == computerChoice) {
        console.log("No one wins! Draw!");
    } else if ((humanChoice == "paper" && computerChoice == "rock") 
    || (humanChoice == "scissor" && computerChoice == "paper")
    || (humanChoice == "rock" &&  computerChoice == "scissor")) {
        humanScore += 1;
        console.log(`You win! ${humanChoice} beats ${computerChoice}. 
            Your score: ${humanScore}. Computer Score: ${computerScore}`);
    } else {
        computerScore += 1;
        console.log(`You loose! ${computerChoice} beats ${humanChoice}. 
            Your score: ${humanScore}. Computer Score: ${computerScore}`);
    }
    userScoreSpan.textContent = humanScore;
    computerScoreSpan.textContent = computerScore;
}

function playGame() {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
}

const rockButton = document.querySelector("#rock-btn");
const paperButton = document.querySelector("#paper-btn");
const scissorButton = document.querySelector("#scissor-btn");
const userScoreSpan = document.querySelector("#user-score");
const computerScoreSpan = document.querySelector("#computer-score");

function buttonClick(e) {
    const computerSelection = getComputerChoice();
    console.log(e);
    let item = "rock";
    switch (e.target.id) {
        case "#rock-btn": 
            item = "rock";
            break;
        case "#paper-btn":
            item = "paper";
            break;
        case "#scissor-btn":
            item = "scissor";
            break;
        default: break;
    }
    playRound(item, computerSelection);
}

rockButton.addEventListener("click", buttonClick);
paperButton.addEventListener("click", buttonClick);
scissorButton.addEventListener("click", buttonClick);