let userScoreCount = 0;
let computerScoreCount = 0;
let screen = document.querySelector(".screen");
let userScore = document.querySelector(".userscore");
let computerScore = document.querySelector(".compscore");

// Click tracking on User Choice
const choices = document.querySelectorAll('.choice');
choices.forEach((choice) => { 
    choice.addEventListener("click" ,() => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
   });
});

// Generate Computer Choice
let genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const rdmNum = Math.floor(Math.random() * 3);
    return options[rdmNum];
}

//Draw Condition
const draw = () => {
    console.log("Draw");
    screen.innerText = "Game was Draw, Try Again"
    screen.style.backgroundColor = "Blue";
}

//show winner on screen
let showWinnerOnScreen = (userWin, compChoice, userChoice) => {
    if (userWin === true) {
         screen.innerText = `You Win, Your ${userChoice} beats ${compChoice}`;
         screen.style.backgroundColor = "green";
         userScoreCount ++;
         userScore.innerText = userScoreCount;
} else {
         screen.innerText = `You Lose, Computers ${compChoice} beats Your's ${userChoice}`;
             screen.style.backgroundColor = "Red";
             computerScoreCount ++;
               computerScore.innerText = computerScoreCount;            
}
}

// Main Logics 
const playGame = (userChoice) => {
    console.log(`Your choice is ${userChoice}`);
    const compChoice = genCompChoice();
    console.log(`The computer choice is ${compChoice}`);

    // Compare Choices
if (userChoice === compChoice){
    draw();
    } else  {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true; 
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinnerOnScreen(userWin, userChoice, compChoice);
    }
}

