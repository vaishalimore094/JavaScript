//Check if a number is even or odd


const prompt=require("prompt-sync")(); 

let number = prompt("Enter a number:"); // Get input from user
number = Number(number); // Convert input to a number

if (number % 2 === 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}