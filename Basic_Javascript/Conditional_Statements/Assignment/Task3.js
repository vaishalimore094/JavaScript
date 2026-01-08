//Task 3: Find the largest of two numbers

const prompt=require("prompt-sync")(); 

let num1 = prompt("Enter the first number:");
let num2 = prompt("Enter the second number:");

num1 = Number(num1);
num2 = Number(num2);

if (num1 > num2) 
    {
    console.log(num1 + " is the largest number.");
    } else if (num2 > num1) 
     {
    console.log(num2 + " is the largest number.");
    } else 
    {
    console.log("Both numbers are equal.");
  }