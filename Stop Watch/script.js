let seconds = 0 ;
let minuts = 0;
let hours = 0;
let timer = null;

function updateDisplay(){
    let s = seconds < 10 ? "0" + seconds : seconds;
    let m = minuts < 10 ? "0" + minuts : minuts ;
    let h = hours < 10 ? "0" + hours : hours ;

    document. getElementById("display").innerText = h + ":" + m + ":" +s ;
}

function start(){
    if(timer !== null){return};
    timer = setInterval(function(){
        seconds++;
        if(seconds === 60){
            seconds = 0;
            minuts ++;
        }
        if(minuts === 60){
            minuts = 0;
            hours++;
        }
        updateDisplay();
    },1000)
}

function stop(){
    clearInterval(timer);
    timer = null;
}
function reset(){
    clearInterval(timer);
    timer = null;
    seconds = 0;
    minuts = 0;
    hours = 0;
    document.getElementById("lapList").innerText = ""

    updateDisplay();
}
function lap(){
    let lapTIme =document. getElementById("display").innerText;
    let li = document.createElement("li");
    li.innerText = "Lap -" + lapTIme;
    document.getElementById("lapList").appendChild(li);
}