let product = [
    {name: "pen", price: 10},
    {name: "copy", price: 50},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40},
    {name: "Botal", price: 40}
];

let card = product.map(function(p){
    return `<div class="card">
    <h3>${p.name}</h3>
    <p> Rs.${p.price}</p>
    <button onclick = "add(${p.price})">Add</buttin>
    </div>`
});

    document.getElementById("box").innerHTML = card.join("");

    let total = 0;

    product.forEach(function(p){
        let total = 0;
    });

    document.getElementById("total").innerText = "sabka total Rs."+ total;

    function add(price){
        total = total + price;

        document.getElementById("total").innerText = "Cart Total: Rs." + total   
     }
