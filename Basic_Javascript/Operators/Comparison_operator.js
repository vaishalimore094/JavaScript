//comparison operator
//(==,===,!=, !==,> ,< ,>=, <=)

//1.equal(==)---its compair only value----------
/*let a=12;
let b=12;
console.log(a==b);//true*/

//String------ its compare value 
let a="12";
let b=12;
console.log(a==b);//true

//2.strict equal(===)----------its compare value as well datatype
/*let c=12;
let d=12;
console.log(c===d);//true*/

//string---string ===number is false
let c="12";
let d=12;
console.log(c===d);//false

//3.(!=)-not equal-------check only equal with value---------------------

    /*  let e=13;
        let f=12;
        console.log(e!=f);//true      */

        //String--If both are string or number are same then its false 

        /*  let e="13";
        let f=12;
        console.log(e!=f);//true      */

         /*  let e="13";
        let f="12";
        console.log(e!=f);//true      */

        let e="13";
        let f="13";
        console.log(e!=f);//false
        //-----------------------------------------------------------------------
 //(!==)-not equal  equal-----check with value as well datatypes
        /*let x="13";
        let y="13";
        console.log(x!==y);//false*/
//----------
       /*  let x="12";
         let y="13";
        console.log(x!==y);//true*/
//------------
        /*let x="12";
         let y=13;
        console.log(x!==y);//true*/

 //---------------
         let x="12";
         let y=12;
        console.log(x!==y);//true 
        
        
 //---------------------------------------------------------------------------------------
 //---(> and <) greater than and less than---------------
        /* let j="12";
         let k=12;
        console.log(j>k);//false  */    
//------------one string
        /* let j="13";
         let k=12;
        console.log(j>k);//true   */  

 
//-----------both string with char
         let j="13amb";
         let k="12";
        console.log(j>k);//true   

//-----------------------------------------------------------------------------------------
//---(> and <) greater than and less than---------------
         let n="12";
         let m=12;
        console.log(n<m);//false   
//------------one string
        /* let n="12";
         let m=13;
        console.log(n<m);//true  */  

 
//-----------both string with char
        /* let n="13amb";
         let m="12";
        console.log(n<m);//false    */   
        
//---(>= and <=) greater than and less than---------------
        /* let p=15;
         let q=12;
        console.log(p<=q);//false    */

//-------------------
         let p=15;
         let q=15;
        console.log(p>=q);//true


    //typeof operator--type check    

 

        