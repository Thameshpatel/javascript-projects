let question = [
    {q: "Inndia ka capital kya hai",opt: ["Mumbai","Delhi","Bhopal","Indore"], ans:1},

    {q: "2 + 2 kitana hota hai", opt: ["2","4","5","6"], ans: 1},

    {q: "HTML ka full from", opt: ["Hyper Text Markup Language ", "Hyper text","Heigh text Machince", "Hello Text"], ans: 0 }
];

let current = 0, score = 0;

function load(){
    document.getElementById("question").innerText = question[current].q;
    for(let i = 0; i < 4; i++){
        document.getElementById("opts"+1).innerText = question[current].opt[1];
    }
}
 
function check(selected){
    if(selected === question[current].ans){score++}
    current++;

    if(current < question.length){load();}
    else{
        document.getElementById("question").innerText = "Quiz Khatm";
        document.getElementById("score").innerText = "Tera Score:" +  "/" + question.length;
    }
}
load();