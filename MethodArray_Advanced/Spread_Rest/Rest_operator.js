//rest operator------------
//used for pack and mostly used inside function

console.log("-------rest with function-------");

function test(...numbers) //rest operator
{
    console.log(numbers);//[ 2, 3, 4, 5, 6 ]
}
test(2,3,4,5,6);

//addition function

function add(...numbers) //rest operator
{
    let result=0;
    for(let value of numbers){
        result=result+value;
    }
        return result;
    }
    console.log(add(2,3,4,5,6,7));//27

    console.log("-------------rest with destructurig-------------------");
    //destructuring

    const obj={name:"vaishali",age:20, city:"pune"};
    const{name,...rest}=obj;
    console.log(name);//vaishali
    console.log(rest);//{ age: 20, city: 'pune' }
    //name remove and pack with remaining element
    
    
    

