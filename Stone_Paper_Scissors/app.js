let userScore =0 ;
let compScore = 0;

// using multiple function for particular task like playing game and score board and anything to divide the work into small tasked function is called modular way of programming

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () =>{
    const options = ["rock","paper", "scissors"];
    const randIdx = Math.floor(Math.random()* 3);
    return options[randIdx];
}

const drawGame = () =>{
    //console.log("The game is Draw !");
    msg.innerText  = "Draww ! , Play Again"
    msg.style.backgroundColor = "yellow"
}

const showWinner = (userWin, userChoice, compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText  = `You win , your ${userChoice} beats ${compChoice}!`;
        msg.style.backgroundColor = "green";
    }else {
        //console.log("You Lose, Nah !");
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText  =`You Lost , ${compChoice} beats your ${userChoice}!`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) =>{
    //console.log("user choice =", userChoice); console.log is used to check and verify the function
    const compChoice = genCompChoice();
    // console.log("compChoice=", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }else{
    let userWin = true;
    if(userChoice === "rock"){
        //scissors, paper
        userWin = compChoice === "paper" ? false : true;
    }else if (userChoice === "paper"){
        // rock , scissor
        userWin = compChoice === "scissors" ? false : true;
    }else {
        //rock , paper
        userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice)=>{
    // console.log(choice)
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
    //   console.log("its clicked");
        playGame(userChoice);
    })

})
