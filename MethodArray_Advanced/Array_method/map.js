//map-----------iterate used map
//1.-----------by using arrow function----------------------

const myarray=["devanshu","vaishali",45,true];
myarray.map((value,index)=>{//callback function (value index)

    console.log(value  + "  index  :-"+index);
});
//interview question------------------------------------------
//difference bet forEach and Map
//forEach-dont return any value,used for DOM changes
//map-return value(createnew array),new array chages then used map

//-forEach return
const myarray1=["devanshu","vaishali",45,true];
 const returnvalue=myarray1.forEach((value,index)=>{//callback function (value index)
 return value;
    
})
console.log(returnvalue);//undefined

let  testnew;
console.log(testnew);

//---map--------
const myarray2=["devanshu","vaishali",45,true];
 const returnvalue1=myarray2.map((value,index)=>{//callback function (value index)
 return value;
    
});
console.log(returnvalue1);
