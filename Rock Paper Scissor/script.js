
function play (user){
    let choice = ["Rock", "Paper","Scissor"];
    let comp = choice[Math.floor(Math.random() * 3)];
    let res = "";

    if(user === comp){res = "Draw! Dono ne " +comp+ "Chuna"}

    else if((user === "Rock" && comp === "Scissor") || (user === "Paper" && comp === "Rock") || (user === "Scissor" && comp === "Paper")){
          res = "Tu Jit Gaya! Computer ne " + comp + "Chuna" ;
    }
    else{
        res = "Tu Har Gaya! Computer ne " + comp + "Chuna";
    }
    document.getElementById("result").innerText = res;
}