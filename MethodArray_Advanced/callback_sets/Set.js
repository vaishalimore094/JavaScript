//sets-----------store unique value,does not allowed duplicate
//type--object
// //syntax

const myset=new Set();
console.log(myset);//Set(0){}

//------------------------------------

const myset1=new Set(["dev",0,true]);
console.log(myset1);//Set(3) { 'dev', 0, true }
//--------------------------------

const myset2=new Set(["dev",0,true,"dev"]);
console.log(myset2 +"type   :"+typeof myset2);//Set(3) { 'dev', 0, true }--store unique value

console.log("----------set methods-------------------------");
//add
const myset3=new Set(["dev",0,true]);

myset3.add("sona");
myset3.add("a");
console.log(myset3);//Set(4) { 'dev', 0, true, 'sona' }

//delete------------------------------------------
myset3.delete("dev");
console.log(myset3);//Set(3) { 0, true, 'sona' }

//has----check value present or/not
const hasvalue=myset3.has("a");//true
console.log(hasvalue);
const hasvalue1=myset3.has("ab");//false
console.log(hasvalue1);

//clers---------------------------------------------
myset3.clear();

//size--------------------
const sizeofset=myset3.size;
console.log(sizeofset);//0..bcz we clear all



//example of set array
const myaray=[1,2,3,4,5,6,7,3,1];
const uniquearray=new Set(myaray);
console.log(uniquearray);//console.log(uniquearray);
const mynewarray=[...uniquearray]
console.log(mynewarray);//[
 // 1, 2, 3, 4,
 // 5, 6, 7
//]


















