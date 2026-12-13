function generate(){
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890@#$";
    let pass = "";

    for(let i = 0; i  < 10; i++){
        pass += chars[Math.floor(Math.random() * chars.length)];

        document.getElementById("Pass").value = pass;

    }
}