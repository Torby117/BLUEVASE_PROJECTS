<<<<<<< HEAD

// *************************************************
//                        NUMBER GUESSING GAME
// **************************************************

    const guess = document.getElementById("guess") 
    const myguess = document.getElementById("myguess") 
    let max = 500 
    let min = 10 
    let guesses = 0; 
    let riding = false 
    let computer = (Math.floor(Math.random() * (max - min + 1)) + min) 
    console.log(computer) 

myguess.onclick = function(e){ 
    e.preventDefault() 

    if(!riding) { 
        let currentGuess = Number(document.getElementById("guess").value); 
        
        if((isNaN(currentGuess))){ 
            window.alert("NOT A NUMBER") 
        } 
        guesses++ 
        
        if( currentGuess < min || currentGuess > max ) { 
            window.alert("OUT OF RANGE") 
        } 
        else if (currentGuess < computer) { 
            window.alert("Guess is too low") 
        } 
        else if (currentGuess > computer) { 
            window.alert("Guess is too high") 
        } 
        else if (currentGuess == computer) { 
             if(guesses == 1){
               window.alert(`BRAVO WHAT A GENUIS ON YOUR ${guesses}ST TRY`) 
             }
            else{ 
            window.alert(`Congratulations ✅✅✅✅✅✅✅✅. it took you up to ${guesses} times to guess`) 
            }
            riding = true 
        } 
    } 
}
=======

// *************************************************
//                        NUMBER GUESSING GAME
// **************************************************

    const guess = document.getElementById("guess") 
    const myguess = document.getElementById("myguess") 
    let max = 500 
    let min = 10 
    let guesses = 0; 
    let riding = false 
    let computer = (Math.floor(Math.random() * (max - min + 1)) + min) 
    console.log(computer) 

myguess.onclick = function(e){ 
    e.preventDefault() 

    if(!riding) { 
        let currentGuess = Number(document.getElementById("guess").value); 
        
        if((isNaN(currentGuess))){ 
            window.alert("NOT A NUMBER") 
        } 
        guesses++ 
        
        if( currentGuess < min || currentGuess > max ) { 
            window.alert("OUT OF RANGE") 
        } 
        else if (currentGuess < computer) { 
            window.alert("Guess is too low") 
        } 
        else if (currentGuess > computer) { 
            window.alert("Guess is too high") 
        } 
        else if (currentGuess == computer) { 
             if(guesses == 1){
               window.alert(`BRAVO WHAT A GENUIS ON YOUR ${guesses}ST TRY`) 
             }
            else{ 
            window.alert(`Congratulations ✅✅✅✅✅✅✅✅. it took you up to ${guesses} times to guess`) 
            }
            riding = true 
        } 
    } 
}
>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
