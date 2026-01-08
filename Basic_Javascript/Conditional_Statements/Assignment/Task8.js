//Task 8: This is an animal tree where you have to print data based on the user's input.

const prompt=require("prompt-sync")(); 



let height = prompt("Is the animal Short or Tall? (Type: short/tall)");

if (height == "short") {
  let squeak = prompt("Can the animal squeak? (yes/no)");
  
  if (squeak == "no") {
    console.log("Might be a squirrel");
  } else if (squeak == "yes") {
    console.log("Might be a rat");
  } else {
    console.log("Invalid input for squeak.");
  }

} else if (height == "tall") {
  let neck = prompt("Does the animal have a short neck or long neck? (Type: short/long)");
  
  if (neck == "long") {
    console.log("Might be a giraffe");
  } else if (neck === "short") {
    let nose = prompt("Does the animal have a long nose? (yes/no)");

    if (nose == "yes") {
      console.log("Might be an elephant");
    } else if (nose === "no") {
      let place = prompt("Does the animal live in water or on land? (Type: water/land)");
      
      if (place === "land") {
        console.log("Might be a rhinoceros");
      } else if (place === "water") {
        console.log("Might be a hippo");
      } else {
        console.log("Invalid input for place.");
      }
    } else {
      console.log("Invalid input for nose.");
    }
  } else {
    console.log("Invalid input for neck.");
  }

} else {
  console.log("Invalid input for height.");
}
