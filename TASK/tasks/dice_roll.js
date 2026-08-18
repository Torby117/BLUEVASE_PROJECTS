<<<<<<< HEAD

// *************************************************
//                        Dice roller
// **************************************************

roll.onclick = function (e){
    e.preventDefault()
    const call = document.getElementById("call").value
    const display = document.getElementById("display")
    let output = []
    let dice_result = []

    for (let i = 0; i < call; i++) {
       const values = Math.floor(Math.random()*6) +1
       output.push(values)
       dice_result.push(`<img src="dice_img/${values}.jpeg" alt="Dice ${values}">`)  
       
    }  
    display.textContent = ( ` value:  ${output.join(", ")}`)
    images.innerHTML = (dice_result.join(" "))  

}



=======

// *************************************************
//                        Dice roller
// **************************************************

roll.onclick = function (e){
    e.preventDefault()
    const call = document.getElementById("call").value
    const display = document.getElementById("display")
    let output = []
    let dice_result = []

    for (let i = 0; i < call; i++) {
       const values = Math.floor(Math.random()*6) +1
       output.push(values)
       dice_result.push(`<img src="dice_img/${values}.jpeg" alt="Dice ${values}">`)  
       
    }  
    display.textContent = ( ` value:  ${output.join(", ")}`)
    images.innerHTML = (dice_result.join(" "))  

}



>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
