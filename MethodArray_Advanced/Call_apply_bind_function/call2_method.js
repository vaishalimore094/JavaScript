//call method--call with  anothor object

const obj1={product:"samsung",prise:"$56",
    adress:{city:"pune",
    pincode:1234,
},
alldetails1:function(){
 //console.log(this);
 console.log(`productname:-${this.product} prise:-${this.prise}`);//productname:-samsung prise:-$56
 
},
};
obj1.alldetails1(); /*{
  product: 'samsung',
  prise: '$56',
  adress: { city: 'pune', pincode: 1234 },
  alldetails: [Function: alldetails]
}*/

//----------------------------------------------------------------------------------------------

const obj2={product:"redmi",prise:"$50",
    adress:{city:"solapur",
    pincode:3456,

},
};
obj1.alldetails1();//productname:-samsung prise:-$56
obj1.alldetails1.call(obj2);//productname:-redmi prise:-$50----------------------call mthod

//-----------------------------------------------------------------------------------------------
const obj3={product:"aple",prise:"$40",
    adress:{city:"latur",
    pincode:4653,

},
};
obj1.alldetails1();//productname:-samsung prise:-$56
obj1.alldetails1.call(obj2);//productname:-redmi prise:-$50----------------------call mthod
obj1.alldetails1.call(obj3);//productname:-aple prise:-$40