
let userScore = 0;
let compScore = 0;

// Select HTML elements
const choices = document.querySelectorAll('.choice');
const message = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Generate computer choice
const getCompChoice = () => {
    const options = ['stone', 'paper', 'scissors'];
    const randIdx = Math.floor(Math.random() * 3);

    return options[randIdx];
};

// Draw game
const drawGame = () => {
    message.innerText = "It's a draw!";
    message.style.backgroundColor = "orange";
};

// Show winner
const showWinner = (userWin) => {
    if (userWin) {
        message.innerText = "You win!";
        message.style.backgroundColor = "green";
    } else {
        message.innerText = "Computer wins!";
        message.style.backgroundColor = "red";
    }
};

// Play game
const playGame = (userChoice) => {

    console.log("User choice:", userChoice);

    // Generate computer choice
    const compChoice = getCompChoice();

    console.log("Computer choice:", compChoice);

    // Check draw
    if (userChoice === compChoice) {
        drawGame();
        return;
    }

    // Check winner
    let userWin = true;

    if (
        (userChoice === 'stone' && compChoice === 'paper') ||
        (userChoice === 'paper' && compChoice === 'scissors') ||
        (userChoice === 'scissors' && compChoice === 'stone')
    ) {
        userWin = false;
    }

    // Update score
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
    } else {
        compScore++;
        compScorePara.innerText = compScore;
    }

    // Display winner
    showWinner(userWin);

    console.log("User Score:", userScore);
    console.log("Computer Score:", compScore);
};

// Add click events
choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.id;

        playGame(userChoice);
    });
});
