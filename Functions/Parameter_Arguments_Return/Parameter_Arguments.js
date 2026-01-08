////parameters,Arguments

const prompt=require("prompt-sync")();

//name="vaishali";

//parameter-------------------
//we are creating function then use parameters
//reuse multiple time
//Arguments------------------
//we  are calling function then pass arguments


//-----------parameter----------------

function add(a,b){

    let c=a+b;
    console.log(c);
    
}
add(6,9);//15
add(8,10);



function Guest(guest)
{
    console.log("hello  "+guest);
    
}
 Guest("vaishali");


 //default

 function Guest1(guest="Guest1")
{
    console.log("hello  "+guest);
    
}
 Guest1("vaishali");//hello vaishali

 //defaultvalue
 function Guest2(guest="Guest2")
{
    console.log("hello  "+guest);
    
}
 Guest2();//hello  Guest2


 //-----------------------------Arguments----------------------------------

 function add1(a)

 {
    console.log(a);
    
 };
 add1();//undefined-----bcz we cannot send value



 //-------------------------------------------------------------
 function add2(a="somevalue")

 {
    console.log(a);
    
 };
 add2();//somevalue

 //----------------------------------------------------
 function add3(a="somevalue")

 {
    console.log(a);
    
 }
 add3(234567);//234567------------default value


 //prompt--------------

 function test(value)
 {
    console.log("hello"+ value);
    
 }
 test(prompt("Hellow Enter Your Name:-"));
