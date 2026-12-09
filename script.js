// 1. SCORE & SCREEN NUMBER
// Starts the score at 0 and grabs the number on the screen
let count = 0;
const countLabel = document.getElementById("countLabel");


// 2. MAIN SCORE FUNCTION
// Changes the score, stops it from going below 0, and updates the screen
function updateCount(amount) {
    count = Math.max(0, count + amount);
    countLabel.textContent = count;
}


// 3. CLICK ACTIONS
// Clicking the cookie adds 1
document.getElementById("cookie").onclick = () => updateCount(1);

// Clicking "increase" adds 1
document.getElementById("increaseBtn").onclick = () => updateCount(1);

// Clicking "decrease" takes away 1
document.getElementById("decreaseBtn").onclick = () => updateCount(-1);

// Clicking "reset" puts the score back to 0
document.getElementById("resetBtn").onclick = () => updateCount(-count);