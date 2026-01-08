//callback----------
//callback is a function call with another function as argument called calllback function
//onefunction is another function
//callback function pass with parametr/arguments--1.any parameter 2.callback parameter
//-----------------------------------------------------------------------
function test(value ) {
    console.log(`vaishali more....... ${value}`);
    
}
test("jayant ingale");//vaishali more....... jayant ingale

//----------------------------------------------------------------------------
//---------------------------not workinh like this-so going for callback function------------------------------------------------------

function test4(value4) {
    console.log(`vaishali more....... ${value4}`);
    callback_four();
    callback_five();
  
    
}
function callback_four() {
    console.log("i am callback function four");
   
    
}
function callback_five() {
    console.log("i am callback function five");
    
}
test4("Jayant ingale");
test4("sourabh more");
//its multiple time execute like for five

//---------------------------------------------------------------------

/*function test1(value1,callback ) {
    console.log(`vaishali more....... ${value1}`);
    callback();
    
}
test1("jayant ingale","more");//TypeError: callback is not a function*/

//---------------------callback function----------------------------------------
function test2(value2,callback ) {
    console.log(`vaishali more....... ${value2}`);
    callback();
    
}
function callback_one() {
    console.log("i am callback function");
    
}
test2("jayant ingale",callback_one);//vaishali more....... jayant ingale
//i am callback function

//------------------------------------------------------------------

function test3(value3,callback ) {
    console.log(`vaishali more....... ${value3}`);
    callback();
    
}
function callback_two() {
    console.log("i am callback function two");
   
    
}
function callback_three() {
    console.log("i am callback function three");
    
}
test3("jayant ingale",callback_two);//vaishali more....... jayant ingale
                                    //i am callback function two
test3("sourabh more",callback_three);//vaishali more....... sourabh more
                                     //i am callback function three


