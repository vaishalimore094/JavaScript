//Numbers--------------

let num=1234;
console.log(num +"Type :"+typeof num);

console.log("----------------------toString-------------------");

//----------------------1.toString-----------------------
//convert number into String
let numString=num.toString();
console.log(numString+"Type"+typeof numString);


console.log("----------------------String-------------------");
//2.--------------String----------------
let num8=45.5;
let Stringnum=String(num8);
console.log(Stringnum +"Type  :- +" +typeof Stringnum);




console.log("----------------------Stirng to number---------")
//String into number

let num7=45.5;
let numvalue=Number(num7);
console.log(numvalue +"Type  :-" +typeof numvalue);




console.log("-----------------tofixed-------------------------");
//tofixed-------------fixed valueif decimal value we want fixed value then use this

let num1=123.4;
let fixvalue=num1.toFixed();
console.log(fixvalue);//123

console.log("----------------------parasInt&parseFloat---------");
//parseInt
let num3=45.5;
const intvalue=parseInt(num3);
const floatvalue=parseFloat(num3);
console.log(intvalue+"type"+typeof intvalue);
console.log(floatvalue+"type"+typeof floatvalue);







