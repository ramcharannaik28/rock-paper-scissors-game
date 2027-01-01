
let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScoreP=document.querySelector("#user-score");
const compScoreP=document.querySelector("#comp-score");

const genCompchoice=()=>{
    const options=["rock","paper","scissors"];
    const index=Math.floor(Math.random()*3);
    return options[index];
}

const showWinner=(userWin,userChoice,compchoice)=>{
    if(userWin){
        userScore++;
        userScoreP.innerText=userScore;
        msg.innerText=`You Win !! Your ${userChoice} beats His/Her ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScoreP.innerText=compScore;
        msg.innerText=`You lose!! His/Her ${compchoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}

const drawGame=(userChoice,compchoice)=>{
    msg.innerText=`Your ${userChoice} and HE/SHE is ${compchoice} are the same`;
    msg.style.backgroundColor="violet";
}

const playGame=(userChoice)=>{
    console.log("userchoice=",userChoice);
    const compchoice=genCompchoice();
    console.log("computer choice is=",compchoice);

    if(userChoice==compchoice){
        drawGame(userChoice,compchoice);
    }
    else{
        let userWin=true;

        if(userChoice==="rock"){
            userWin=compchoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compchoice==="rock"?true:false;
        }
        else{
            userWin=compchoice==="paper"?true:false;
        }

        showWinner(userWin,userChoice,compchoice);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        console.log("choice was clicked",userChoice);
        playGame(userChoice);
    })
})
