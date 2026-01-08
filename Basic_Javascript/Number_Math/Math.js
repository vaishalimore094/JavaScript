//Math------------------------------------------------------------------------
//Methods-------PI,random,rounds,qrt,ceil,floor,abs

console.log("-----------------------------------pi--------------------");

//--------------1.Pi-----------------------------------
console.log(Math.PI);

console.log("------------------------Random----------------------");

//----------2.random--------------------------------------------
console.log(Math.random);

const numrandom=Math.random() * 100;
console.log(numrandom);

console.log("------------------------Round----------------------");

//----------2.round-------------------------------------------
let num=12.2345;
let roundvalue=Math.round(num);
console.log(roundvalue);

console.log("------------------------sqrt(squareroot)----------------------");

//----------2.squrt-------------------------------------------

console.log(Math.sqrt(64));

console.log("------------------------ceil(top)&floor(lowesr)----------------------");

//----------5.ceil &floor-------------------------------------------
let num1=12.6;
let ceilvalue=Math.ceil(num1);
console.log(ceilvalue);
let floorvalue=Math.floor(num1);
console.log(floorvalue);


console.log("------------------------abs------convert -ve to +ve----------------");

//----------5.abs---------------------------------if +ve then get +ve if -ve then it will get +ve----------
let num2=-123;

let numpositive=Math.abs(num2);
console.log(numpositive);





