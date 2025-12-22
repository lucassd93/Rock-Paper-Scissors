function getComputerChoice() {
    if (Math.floor(Math.random()*3+1) === 1) {
        return "rock";
}   else if (Math.floor(Math.random()*3+1) === 2) {
        return "paper";
} else {
        return "scissors";
}}

function getHumanChoice() {
        let choice = prompt("Do you choose rock, paper or scissors?");
        return choice;
}

let humanScore = 0;
let computerScore = 0

function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerSelection)  {
                console.log("It's a tie. Please play again")
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
                console.log("You win, scissors beats paper");
                humanScore ++;
        } else if (humanChoice === "rock" && computerChoice=== "scissors") {
                console.log("You win, rock beats scissors");
                humanScore ++;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
                console.log("You win, paper beats rock");
                humanScore ++;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
                console.log("You lose, rock beats scissors");
                computerScore ++;
        } else if (humanChoice === "rock" && computerChoice === "paper") {
                console.log("You lose, paper beats rock");
                computerScore ++;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
                console.log("You lose, scissors beats paper");
                computerScore ++;
        }
}

let humanSelection = getHumanChoice().toLowerCase();
let computerSelection = getComputerChoice();

playRound(humanSelection,computerSelection);