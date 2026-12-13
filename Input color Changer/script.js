const input = document.getElementById("inputcolor");

input.addEventListener("input",function(){
    document.body.style.background = input.value;
});