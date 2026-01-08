//Task 5: Grade calculator

const prompt=require("prompt-sync")(); 


let marks = prompt("Enter your marks  :")
let grade;

if (marks >= 90) {
  grade = "A";
} else if (marks >= 80) {
  grade = "B";
} else if (marks >= 70) {
  grade = "C";
} else if (marks >= 60) {
  grade = "D";
} else {
  grade = "F";
}

console.log("Your Grade is: " + grade);