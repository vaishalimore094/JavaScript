//shallo copy
console.log("-----------------method 1----------------");


const obj={product:"iphone",
        prise:234,
        Adress:{city:"pune",pincode:1234,},//nested object
};

//shallo copy--------dont create shallow copy so goes to deep copy
const obj_product={...obj};
obj.prise="$99";
obj.Adress.city="nashik";
console.log(obj);/*{
  product: 'iphone',
  prise: '$99',
  Adress: { city: 'nashik', pincode: 1234 }
}*/
console.log(obj_product);/*{
  product: 'iphone',
  prise: 234,
  Adress: { city: 'nashik', pincode: 1234 }
}*/


//Deep copy---------------------

const obj_one={product:"samsung",
        prise:234,
        Adress:{
          city:"pune",
          pincode:1234,
               },//nested object
};

const obj_two=JSON.parse(JSON.stringify(obj_one));//stringify---get all o/p in String
//parse --convert String to object

obj_one.Adress.city="solapur";
obj_two.Adress.city="mumbai";
console.log(obj_one);//{product: 'samsung',prise: 234,Adress: { city: 'solapur', pincode: 1234 }--------deep copy

console.log(obj_two);//{ product: 'samsung', prise: 234 Adress: { city: 'mumbai', pincode: 1234 }




