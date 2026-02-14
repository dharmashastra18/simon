let gameSeq = [];
let userSeq = [];
let topScore = document.querySelector('#score').innerText;
// let currScore = 0;
let buttons = ["yellow","green","purple","red"];

let h2 = document.querySelector('h2');


let started = false;
let level = 0;

document.addEventListener("keypress",function(){
    if(started == false){
        started = true;

        levelup();
    }
});


function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    },250);
}

function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*3);
    let randColor = buttons[randIdx];
    gameSeq.push(randColor);
    let randBtn = document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML = `Game was Over!!! your score was <b>${level}</b> <br> Press any key to start`;

        document.querySelector('body').style.backgroundColor = "red";

        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = "white";
        },150)
        if(level > topScore){
            document.querySelector('#score').innerHTML = `<h2>${level}</h2>`;
            document.querySelector('#score').setAttribute("class",`${level}`);
        }

        reset();
    }
}


function btnPress(){
    btnFlash(this);
    let btn = this;
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let btns = document.querySelectorAll('.btn');
for(btn of btns){
    btn.addEventListener("click",btnPress);
}


function reset(){
    userSeq = [];
    gameSeq = [];
    started = false;
    level = 0;
}