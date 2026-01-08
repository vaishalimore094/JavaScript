//Task 6: Number Guessing Game

const prompt=require("prompt-sync")(); 

let secretNumber = 5; // fixed number
let guess = parseInt(prompt("Guess the number (between 1 and 10):"));

if (guess==secretNumber) {
  console.log("Correct! You guessed the number.");
} else {
  console.log("Wrong guess! The correct number was " + secretNumber);
}