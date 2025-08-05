let ranNum = Math.floor(Math.random() * 100) + 1;
let attempts = 0; 

const input = document.querySelector('#guess');
const submitBtn = document.querySelector('#submit');
const againBtn = document.querySelector('#again');
const msg = document.querySelector('#msg');
const guess = document.querySelector('#guesses');
const toggleBtn = document.querySelector('#toggleBtn');
const body = document.querySelector('body');

//submit Button
submitBtn.addEventListener('click', () =>
{
    const userGuess = Number(input.value);

    if(userGuess <1 || userGuess > 100)
    {
        msg.textContent = '⚠️Please enter a number between 1 and 100';
        msg.style.color = 'red';
        return;
    }
    attempts++;
    playGame(userGuess);

});  

const drawGame = () => {
    msg.textContent = `Congratulations! You guessed the number ${ranNum} in ${attempts} attempts.`;
    msg.style.color = 'green';
    guess.textContent = `Your guesses: ${input.value}`;
    againBtn.style.display = 'block';
    input.disabled = true;
    submitBtn.disabled = true;
}

const playGame = (userGuess) => {
    if(userGuess === ranNum)
    {
        drawGame();
    }
    else
    {
        if(userGuess < ranNum)
        {
            msg.textContent = 'Too low! Try again.';
            msg.style.color = 'purple';
        }
        else if(userGuess > ranNum)
        {
            msg.textContent = 'Too high! Try again.';
            msg.style.color = 'blue';
        }
    }
    guess.textContent = `Attempts: ${attempts}`;
    input.value = ''; //clear input field
    input.focus(); //focus back on input field
}

againBtn.addEventListener('click', () => 
{
    ranNum = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    input.disabled = false;
    submitBtn.disabled = false;
    msg.textContent = '';
    guess.textContent = '';
    againBtn.style.display = 'none';
    input.value = '';
    input.focus();
});  

// // Toggle Dark/Light Mode
// let isDaskMode = false;
// toggleBtn.addEventListener('click', () => {
//     isDaskMode = !isDaskMode;
//     if(isDaskMode) {
//         body.style.backgroundColor = '#333';
//         body.style.color = '#fff';
//         toggleBtn.textContent = 'Light Mode';
//     } else {
//         body.style.backgroundColor = 'white';
//         body.style.color = '#000';
//         toggleBtn.textContent = 'Dark Mode';
//     }
// });