//Switch statements---------------------multiple values we need to excute code then we use switch statements
//syntax-----

//      switch(statements){case1 case2 case3}
const prompt=require("prompt-sync")();


let job_role=prompt("Enter your jobrole:- ")
switch(job_role)
{
        case"teacher":
        console.log("hellow you are teacher....");
        break;

        case "doctor":
        console.log("Hellow you are a good doctor");
        break;

        case "driver":
        console.log("Hellow you are a good driverr");
        break;
        default:
        console.log("invalide input----------");
        break;
       
        
}