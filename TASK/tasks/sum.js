<<<<<<< HEAD
// *************************************************
//                        Summation
// **************************************************

const operator = document.getElementById("op");
const number1 = document.getElementById("num1")
const number2 = document.getElementById("num2")
const resulta = document.getElementById("result")

mylogin.onclick = function(e){
    e.preventDefault()
const operator = document.getElementById("op").value;
const number1 = Number(document.getElementById("num1").value);
const number2 = Number(document.getElementById("num2").value);


if(operator == "-"){ 
    execute = number1 - number2
    resulta.textContent = (`${execute}`)   
}

else if(operator == "+"){
     execute = number1 + number2
    resulta.textContent = (`${execute}`)
}
else if(operator == "*"){
     execute = number1 * number2
resulta.textContent = (`${execute}`)
}
else if(operator == "/"){
     execute = number1 / number2
 resulta.textContent = (`${execute}`)
}
else{
   execute = window.alert(`BIG ERROR`)
}
}





   

=======
// *************************************************
//                        Summation
// **************************************************

const operator = document.getElementById("op");
const number1 = document.getElementById("num1")
const number2 = document.getElementById("num2")
const resulta = document.getElementById("result")

mylogin.onclick = function(e){
    e.preventDefault()
const operator = document.getElementById("op").value;
const number1 = Number(document.getElementById("num1").value);
const number2 = Number(document.getElementById("num2").value);


if(operator == "-"){ 
    execute = number1 - number2
    resulta.textContent = (`${execute}`)   
}

else if(operator == "+"){
     execute = number1 + number2
    resulta.textContent = (`${execute}`)
}
else if(operator == "*"){
     execute = number1 * number2
resulta.textContent = (`${execute}`)
}
else if(operator == "/"){
     execute = number1 / number2
 resulta.textContent = (`${execute}`)
}
else{
   execute = window.alert(`BIG ERROR`)
}
}





   

>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
