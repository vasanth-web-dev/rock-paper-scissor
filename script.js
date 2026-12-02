var me;
var opponent;
var myScore = 0;
var opponentScore = 0;

var choices = ["rock", "paper", "scissor"];
var imageFiles = {
    rock: "Rock.png",
    paper: "Paper.png",
    scissor: "Scissor.png"
};

window.onload = function() {
    for(let i = 0; i < choices.length; i++) {
        let choice = document.createElement("img");
        choice.id = choices[i];
        choice.src = imageFiles[choices[i]];
        choice.addEventListener("click", selectChoice);
        document.getElementById("options").append(choice);
    }
    document.getElementById("reset").addEventListener("click", resetGame);
}

function selectChoice() {
    me = this.id;
    document.getElementById("my-selection").src = imageFiles[me];

    opponent = choices[Math.floor(Math.random() * choices.length)];
    document.getElementById("opponent-selection").src = imageFiles[opponent];

    if(me === opponent) {
        myScore += 1;
        opponentScore += 1;
    }
    else {
        if(me == "rock") {
            if(opponent == "paper") {
                opponentScore += 1;
            }
            else if(opponent == "scissor") {
                myScore += 1;
            }
        }
        else if(me == "scissor") {
            if(opponent == "rock") {
                opponentScore += 1;
            }
            else if(opponent == "paper") {
                myScore += 1;
            }
        }
        else if(me == "paper") {
            if(opponent == "scissor") {
                opponentScore += 1;
            }
            else if(opponent == "rock") {
                myScore += 1;
            }
        }
    }

    document.getElementById("my-point").innerText = myScore;
    document.getElementById("opponent-point").innerText = opponentScore;
}

function resetGame() {
    myScore = 0;
    opponentScore = 0;
    document.getElementById("my-point").innerText = 0;
    document.getElementById("opponent-point").innerText = 0;
    document.getElementById("my-selection").removeAttribute("src");
    document.getElementById("opponent-selection").removeAttribute("src");
}
