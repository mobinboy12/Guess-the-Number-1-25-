'use strict';


let number = Math.trunc(Math.random()*26);
let score = 25;
let highscore = 0;


 document.querySelector('.check').addEventListener('click', function(){
    const guess = Number(document.querySelector('.guess').value);

    if(!guess){
        console.log(document.querySelector('.message').textContent = "No Number entered!"); 
    }  
    else if (Math.abs(guess - number ==3 || guess - number ==2 || guess - number ==1 || number - guess == 3 || number - guess ==2 || number - guess ==1)){
        document.querySelector('.message').textContent = "HOTTER";
        score--;
    }
    else if (guess == number){
        document.querySelector('.message').textContent = "Correct number!";
        highscore++;
        document.querySelector('.highscore').textContent = highscore;
        document.querySelector("body").style.backgroundColor = "#008000";
        document.querySelector(".number").style.width = "20rem";
        document.querySelector('.number').textContent = number;

    }
    else if (guess > number ){
        document.querySelector('.message').textContent = "Too high. Try again!";
        score--;
        document.querySelector('.score').textContent = score;
       
     }
    else if (guess < number ){
        document.querySelector('.message').textContent = "Too low. Try again!";
        score--;
        document.querySelector('.score').textContent = score;
    }

});

document.querySelector(".again").addEventListener('click', function(){
    score = 25;
    highscore = 0;
    number = Math.trunc(Math.random()*26);
    document.querySelector('.message').textContent = "Start guessing...";
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = "?";
    document.querySelector('.guess').value = "";
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").style.width = "15rem";
});
