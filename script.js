const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

const playAgain = document.getElementById("playAgain");
const restart = document.getElementById("restart");
const resetScore = document.getElementById("resetScore");

const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const drawScore = document.getElementById("drawScore");

const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let board = ["","","","","","","","",""];
let gameOver = false;

let player = "X";
let computer = "O";

let pScore = 0;
let cScore = 0;
let dScore = 0;

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
cell.addEventListener("click",playerMove);
});

restart.onclick = resetBoard;

playAgain.onclick = ()=>{
popup.classList.remove("show");
resetBoard();
};

resetScore.onclick=()=>{
pScore=0;
cScore=0;
dScore=0;
updateScore();
resetBoard();
};

function playerMove(){

if(gameOver) return;

const index=this.dataset.index;

if(board[index]!="") return;

move(index,player);

if(gameOver) return;

statusText.innerText="Computer Thinking...";

setTimeout(computerMove,500);

}

function computerMove(){

if(gameOver) return;

let moveIndex=bestMove();

move(moveIndex,computer);

}

function move(index,symbol){

board[index]=symbol;

cells[index].innerText=symbol;

cells[index].classList.add(symbol.toLowerCase());

clickSound.currentTime=0;
clickSound.play();

checkWinner();

if(!gameOver){

statusText.innerText=
symbol==player ?
"Computer Turn"
:
"Your Turn";

}

}

function bestMove(){

// Win

for(let p of winPatterns){

let [a,b,c]=p;

let arr=[board[a],board[b],board[c]];

if(arr.filter(x=>x==computer).length==2 &&
arr.includes("")){

return p[arr.indexOf("")];

}

}

// Block

for(let p of winPatterns){

let [a,b,c]=p;

let arr=[board[a],board[b],board[c]];

if(arr.filter(x=>x==player).length==2 &&
arr.includes("")){

return p[arr.indexOf("")];

}

}

// Center

if(board[4]=="") return 4;

// Corners

const corners=[0,2,6,8];

let freeCorners=corners.filter(i=>board[i]=="");

if(freeCorners.length){

return freeCorners[Math.floor(Math.random()*freeCorners.length)];

}

// Random

let empty=[];

board.forEach((v,i)=>{

if(v=="") empty.push(i);

});

return empty[Math.floor(Math.random()*empty.length)];

}

function checkWinner(){

for(let pattern of winPatterns){

const[a,b,c]=pattern;

if(
board[a] &&
board[a]==board[b] &&
board[b]==board[c]
){

gameOver=true;

cells[a].classList.add("win");
cells[b].classList.add("win");
cells[c].classList.add("win");

if(board[a]==player){

pScore++;

popupText.innerText="🎉 You Win!";

}else{

cScore++;

popupText.innerText="🤖 Computer Wins";

}

updateScore();

popup.classList.add("show");

winSound.play();

return;

}

}

if(!board.includes("")){

gameOver=true;

dScore++;

updateScore();

popupText.innerText="🤝 Match Draw";

popup.classList.add("show");

drawSound.play();

}

}

function updateScore(){

playerScore.innerText=pScore;
computerScore.innerText=cScore;
drawScore.innerText=dScore;

}

function resetBoard(){

board=["","","","","","","","",""];

gameOver=false;

cells.forEach(cell=>{

cell.innerText="";

cell.className="cell";

});

statusText.innerText="Your Turn";

}