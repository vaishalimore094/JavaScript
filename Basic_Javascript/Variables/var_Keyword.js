/*---------------variables--------------------
variables is a container to store value (String, number,array obj)
firstname="Vaishali"----------reuse variable ----

----variables in javascript----------------------
--keywords---
  1.var
  2.let
  3.const ------
    ES6 only used var keyword after ES8 we are used all keywords--
   -------------------- Difference-----------
    Scope,reasign,redeclare , usecase,hosting ---
    --variable Name declaration---------------
    
    ---------------------------1.var-----------------------*/



//var declaration
    firstname="vaishali";
    

    var firstname="vaishali more";
    console.log(firstname);

//redeclare var keyword
    var firstname="Vishwas More";
    console.log(firstname);

//reassign  var keyword
    var lastname="More";
    lastname="Ingale";
    console.log(lastname);

//scope    
//1.block scope------var no block scope
{ 
    var age=13;
 }
 console.log(age);
    
 