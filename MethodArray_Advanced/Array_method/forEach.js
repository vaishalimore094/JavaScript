//-----Array_Methods used for iterate arrays 
//foreach,map,filter,reduce

//1.ForEach--

const myarray=["devanshu","vaishali",45,true];
myarray.forEach((value,index)=>{//callback function (value index)

    console.log(value  + "  index  :-"+index);
});
//-------output----------
//-devanshu index :-0
//vaishali index- 1
//45  index -2
//true  index -4

//-------------------------------declaration function
const myarray1=["devanshu","vaishali",45,true];

function test( value ,index){
    console.log(value);
}
myarray1.forEach(test);

//-nasterd array-----------
const myarray2=["devanshu","vaishali",45,true,{name:"sourabh,age:45"}];

function test( value ,index){
    console.log(value);
}
myarray2.forEach(test);

