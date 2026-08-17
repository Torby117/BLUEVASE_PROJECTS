
// *************************************************
//                        Random Counter
// **************************************************
    

let roll = document.getElementById("roll");
let reset = document.getElementById("reset");
let spin = document.getElementById("spin");
let spin2 = document.getElementById("spin2");
let spin3 = document.getElementById("spin3");
let min = 4
let max = 10
let rl =

  roll.onclick = function () {
    spin.textContent = Math.floor(Math.random() * (max - min) + 1)
    spin2.textContent = Math.floor(Math.random() * (max - min) + 1)
    spin3.textContent = Math.floor(Math.random() * (max - min) + 1)
  }
reset.onclick = function () {
  rl = 0
  spin.textContent = rl
  spin2.textContent = rl
  spin3.textContent = rl
}


























































