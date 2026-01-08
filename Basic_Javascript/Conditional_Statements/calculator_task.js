//calculator by using if_else//

//input=1,input=2 ,input=+------------------output =1+2=3;
const prompt=require("prompt-sync")();

let num1=parseInt(prompt("enter first number  :")); //string=strinng=concatlike 12+2=122
let num2=parseInt(prompt("Enter second number  :"));
let operator=prompt("Enter operator(+,-,/,*)");
let result;
if(operator=="+")
  {
    result=num1+num2;
    
  }
  else if(operator=="-")
    {
    result=num1-num2;
    }
    else if(operator=="/")
    {
      result=num1/num2;
      }
      else if(operator=="*")
     {
        result=num1*num2;
    }
    else
      {
        result="invalid input----------";
      }
      console.log(num1+operator+num2+"=" +result);
      



      //------------------String to Interger----------------------------------------
    /* 
     const value= parseInt(prompt("Enter value :- "));//convert String to Numbar
     console.log(value + "Type :-"+typeof value);*/