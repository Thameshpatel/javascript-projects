function add(val){
    document.getElementById("display").value += val;
}

function calculate(){
    let result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
}

function clearAll(){
    document.getElementById("display").value = "";
}
function backspace(){
     let display = document.getElementById("display");
     display.value = display.value.slice(0, -1);
}

document.addEventListener("keydown",function(event){
    let display = document.getElementById("display");

    if("0123456789 +-*/.".includes(event.key)){
        display.value += event.key;
    }
    else if(event.key === "Enter"){
        calculate();
    }

    else if(event.key === "Backspace"){
        backspace();
    }

    else if(event.key === "Escape"){
        clearAll();
    }
});