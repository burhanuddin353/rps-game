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
}

function playGame() {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
}

playGame();
playGame();
playGame();
playGame();
playGame();
