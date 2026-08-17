//*************************************************
//                        counter
// **************************************************
let decrease = document.getElementById("decrease")
let reset = document.getElementById("reset");
let increase = document.getElementById("increase");
let counter = document.getElementById("counter");
let count =  
decrease.onclick = function() {
    if(count<0){  
    counter.textContent = 0 
}
else{  
    count--
     counter.textContent = count
     }
     }

reset.onclick = function() {
     count = 0
     counter.textContent = count
     }

increase.onclick = function() {
     count++
     counter.textContent = count
 }