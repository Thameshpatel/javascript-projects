function addTask(){
    let input = document.getElementById("task");
     
    if(input.value === ""){
        alert("Enter some work.");
        return;
    }
    let li = document.createElement("li");
    li.innerText = input.value;
    li.onclick = function(){
        li.classList.toggle("done");
    };

    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.style.background = "red";
    delbtn.onclick = function(){
        li.remove();
    };

    li.appendChild(delbtn);
    document.getElementById("list").appendChild(li);
    input.value = "";

}