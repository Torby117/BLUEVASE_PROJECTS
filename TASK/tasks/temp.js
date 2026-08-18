<<<<<<< HEAD

// *************************************************
//                        TEMP
// **************************************************

const display = document.getElementById("display")
const celsius = document.getElementById("celsius")
const fahrenheit = document.getElementById("fahrenheit")
const conv = document.getElementById("conv")
const result = document.getElementById("result")

conv.onclick = function(e){
    e.preventDefault()
if(celsius.checked) {
 cel = document.getElementById("display").value;
   execute = Math.floor(5/9*(cel-32));
    result.textContent = execute + "deg"
}
else if (fahrenheit.checked){
    fah = document.getElementById("display").value;
    execute = Math.floor((9/5)*fah+32);
    result.textContent = execute + "deg"
}
else{
    result.textContent = "select a unit"
}
}














   
=======

// *************************************************
//                        TEMP
// **************************************************

const display = document.getElementById("display")
const celsius = document.getElementById("celsius")
const fahrenheit = document.getElementById("fahrenheit")
const conv = document.getElementById("conv")
const result = document.getElementById("result")

conv.onclick = function(e){
    e.preventDefault()
if(celsius.checked) {
 cel = document.getElementById("display").value;
   execute = Math.floor(5/9*(cel-32));
    result.textContent = execute + "deg"
}
else if (fahrenheit.checked){
    fah = document.getElementById("display").value;
    execute = Math.floor((9/5)*fah+32);
    result.textContent = execute + "deg"
}
else{
    result.textContent = "select a unit"
}
}














   
>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
