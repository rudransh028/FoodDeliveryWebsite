let total=0;

function login(){

let name=document.getElementById("name").value;

let address=document.getElementById("address").value;

if(name=="" || address==""){

alert("Fill all details");

return;

}

document.querySelector(".user").style.display="none";

document.getElementById("website").style.display="block";

}

function searchRestaurant(){

let search=document.getElementById("search").value.toLowerCase();

let restaurant=document.getElementsByClassName("restaurant");

for(let i=0;i<restaurant.length;i++){

if(restaurant[i].innerText.toLowerCase().includes(search))

restaurant[i].style.display="block";

else

restaurant[i].style.display="none";

}

}

function menu(name){

let div=document.getElementById("menu");

if(name=="Pizza Hut"){

div.innerHTML=`

<h2>Pizza Hut Menu</h2>

<p>Paneer Pizza ₹299 <button onclick="add(299)">Add</button></p>

<p>Garlic Bread ₹149 <button onclick="add(149)">Add</button></p>

`;

}

if(name=="Burger King"){

div.innerHTML=`

<h2>Burger King Menu</h2>

<p>Veg Burger ₹129 <button onclick="add(129)">Add</button></p>

<p>French Fries ₹99 <button onclick="add(99)">Add</button></p>

`;

}

}

function add(price){

total+=price;

document.getElementById("total").innerHTML="Total ₹"+total;

}

function checkout(){

alert("Order Placed\nTotal ₹"+total);

}