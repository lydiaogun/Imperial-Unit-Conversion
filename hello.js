let number = document.getElementsByTagName("input")[0];
let button = document.getElementsByTagName("button")[0];
let title = document.getElementsByClassName("title")[0];
let lengthDisplay = document.getElementById("lvalue")
let volumeDisplay = document.getElementById("vvalue")
let massDisplay = document.getElementById("mvalue")

button.addEventListener("click", function() {
    let num = number.value;
    let length = num + " meters = " + (Number(num) * 3.281).toFixed(3) + " feet" + " | " + num + " feet = " + (Number(num)/3.281).toFixed(3) + " metres"
    let volume = num + " litres = " + (Number(num) * 0.264).toFixed(3) + " gallons" + " | " + num + " gallons = " + (Number(num)/0.264).toFixed(3) + " litres"
    let mass = num + " kilos = " + (Number(num) * 2.204 ).toFixed(3) + " pounds" + " | " + num + " pounds = " + (Number(num)/3.204).toFixed(3) + " kilos"
    lengthDisplay.innerHTML = length
    volumeDisplay.innerHTML = volume
    massDisplay.innerHTML = mass
 })