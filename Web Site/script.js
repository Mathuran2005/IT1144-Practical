function filterPlaces(category){

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

const type =
card.getAttribute("data-type");

if(category==="all" || type===category){
card.style.display="block";
}
else{
card.style.display="none";
}

});
}

document.addEventListener("DOMContentLoaded",()=>{

const search =
document.getElementById("searchInput");

if(search){

search.addEventListener("keyup",function(){

const value =
this.value.toLowerCase();

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

const name =
card.getAttribute("data-name");

if(name.includes(value)){
card.style.display="block";
}
else{
card.style.display="none";
}

});

});

}

});

function showInfo(title,text){

alert(title + "\n\n" + text);

}

function calculatePrice(){

const place =
document.getElementById("place").value;

const days =
document.getElementById("days").value;

const result =
document.getElementById("result");

if(days>0){

const total =
place * days;

result.innerHTML =
"Total Cost: Rs. " +
Number(total).toLocaleString();

}
else{

result.innerHTML =
"Please enter valid days.";

}

}

function confirmBooking(){

const name =
document.getElementById("name").value;

const destination =
document.getElementById("destination").value;

const date =
document.getElementById("date").value;

if(name==="" || date===""){

alert("Please fill all fields.");

}
else{

alert(
"Congratulations " +
name +
"!\n\nYour trip to " +
destination +
" on " +
date +
" has been booked successfully."
);

}

}