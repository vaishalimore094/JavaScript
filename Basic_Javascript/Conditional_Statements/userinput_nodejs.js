
//we cant use userinput in commmnad js file we need to add below--------------
// third party package install-prompt-sync
// npm init -y----------------package-json generate
// npm i prompt-sync--------------install pompt
// require("prpmpt-sync")-----------
const prompt=require("prompt-sync")();

 //2.-------------------------------------------------------------------
 //1.---------------------------------------------------------------------
        let JayantAge=prompt("Enter a number");
        if (JayantAge>=32) 
            {
            console.log("you are eligible for voting")//if
        }else{
            console.log("you are not eligible for vote")
        }

//3.---------------------------------------------------------------------
        let VaibhavAge=prompt("Enter a number");
        if (VaibhavAge>=32) 
            {
            console.log("you are eligible for voting")
        }else{
            console.log("you are not eligible for vote")//else
        }
//3.---------------------------------------------------------------------
        let MabavAge=prompt("Enter a number");
        if (MabavAge>=32) 
            {
            console.log("you are eligible for voting")//if
        }else{
            console.log("you are not eligible for vote")
        }


       
        