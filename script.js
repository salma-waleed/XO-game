////////////////// create cells /////////////////
let container = document.getElementById("container")
function create(){
    let cells = document.createElement("div");
    cells.classList = "cells";
    for(let i = 0 ; i <9 ; i++){
        let p = document.createElement("p");
        p.classList = ("cell");
        p.id = i+1;
        cells.appendChild(p);
    }
    container.appendChild(cells)
};
create();
let bot  = document.getElementById("bot");
let res  = document.getElementById("res");
container.insertAdjacentElement("beforeend" , bot);
let cell = document.querySelectorAll(".cell");

/////////////////////////// js functions  ///////////////


let turn = 'X'
let topTxt = document.getElementById("topTxt")

function startGame (){
    cell.forEach(element => {
    element.addEventListener("click" , () =>{
        if(element.innerHTML === ""){
            element.innerHTML = turn;
            turn = (turn == 'X')? "O" :"X";
            topTxt.innerHTML =turn;
            checkUp();
        }
    })
});
}

startGame();


function checkUp(){
    let dataArray = Array.from(document.querySelectorAll(".cell")).map(cell => cell.innerHTML);
    let winCases = [
        [1,2,3],
        [4,5,6],
        [7,8,9],
        [1,4,7],
        [2,5,8],
        [3,6,9],
        [1,5,9],
        [3,5,7]
    ];

    let winner = null;

    for (let [a,b,c] of winCases){
        if(dataArray[a-1] && dataArray[a-1] === dataArray[b-1] && dataArray[a-1] === dataArray[c-1]){
            winner = dataArray[a-1];
            break;
        }
    }

    if (winner){
        topTxt.innerHTML = `${winner} - WIN`;
        cell.forEach(cell => cell.style.pointerEvents = "none");
        bot.style.display = "block";
        res.style.display = "block";
    }else if(!dataArray.includes("")){
        topTxt.innerHTML = 'OOPS';
        bot.style.display = "block";
        res.style.display = "block";
    }
};





res.addEventListener("click", () => {
    cell.forEach(c => {
        c.innerHTML = "";
        c.style.pointerEvents = "auto";
    });
    topTxt.innerHTML = "XO game";
    bot.style.display = "none";
    res.style.display = "none";
    turn = 'X'; 
});