//Task 4: Check eligibility to vote (age >= 18)



const prompt=require("prompt-sync")(); 

let age = prompt("Enter yoyr age  :-");

if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible to vote");
}
