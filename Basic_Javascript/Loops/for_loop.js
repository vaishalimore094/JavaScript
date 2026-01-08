//for loop



const prompt=require("prompt-sync")();

//syntax

for( let i=0;i<=5;i++)//startloop,condition,increment/decrement
{
    console.log(i);
    
}//0,1,2,3,4,5


const myarray=["vaishali","many","Jabu","sona"];
for(let i=0;i<myarray.length;i++)//stat from index
{
    console.log(i);//0.1,2,3,
    console.log(myarray[i]);//vaishali,many,jabu,sona
    
}

//find even number 1-20;

for(let i=0;i<=20;i++)
{
    console.log(i);
    if (i%2===0) 
        {
        console.log(i);
        
        }
    
}

//by using user input
let num=prompt("Enterv Numbet");

for(let j=0;j<=20;j++)
{
    console.log(j);
    if (j%2===0) 
        {
        console.log(j);
        
        }
    
}

console.log("---------------------table creation----------------------------");


//table creation using for loop===%*5
let num1=prompt("Enterv Numbet");


for(let k=1;k<=10;k++)
{
    console.log(k*num1);
    
}

