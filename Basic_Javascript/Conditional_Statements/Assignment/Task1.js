//1: Check if a number is positive, negative, or zero in javascript

const prompt=require("prompt-sync")();

let number = prompt("Enter a number:"); // Get input from user
number = Number(number); // Convert to number

if (number > 0) 
    {
       console.log("The number is positive.");
    } 
    else if (number < 0)
     {
        console.log("The number is negative.");
     } else 
     {
        console.log("The number is zero.");
      }