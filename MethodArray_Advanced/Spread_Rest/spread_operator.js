//--------Spread---------------object Array copy create or clone then used spread/rest----or mreage two array--
//syntax 
 //      ------------>>>>         ...
//spread-unpack
//rest-pack

console.log("---------spread operator with array-----------------------");


//spread operator with array




let myarray=[4,"dev",true];
let mynewarray=myarray;
myarray[0]="Manny";

console.log(myarray);//[ 'Manny', 'dev', true ]
console.log(mynewarray);//[ 'Manny', 'dev', true ]//create only same array not copy created


//-------------spread operator-----(...)-----------

let myarray1=[4,"dev",true];
let mynewarray1=[...myarray1];
myarray1[0]="vaishali";
console.log(myarray1);//[ 'vaishali', 'dev', true ]
console.log(mynewarray1);//[ 4, 'dev', true ]



console.log("------merge with two array by using spread------------------------");

//merge two array
const a=[1,2,3];
const b=[4,5,6];
const c=[...a,...b];
console.log(c);//[ 1, 2, 3, 4, 5, 6 ]


console.log("---------spread operator with Object----------------");
//spread operator with object---------shallow copy

const obj={ username:"vaishali",
              age:30,
};
const newobj=obj;
console.log(obj);//{ username: 'vaishali', age: 30 }
console.log(newobj);//{ username: 'vaishali', age: 30 }--not create copy

//copy creation//1.shallow copy

const obj1={ username:"vaishali",
              age:30,
};
const newobj1={...obj1};
obj1.username="Jayant";
console.log(obj1);//{ username: 'Jayant', age: 30 }
console.log(newobj1);//{ username: 'vaishali', age: 30 }


console.log("-----------merge object----------------------");

//merge object

const obj_one={ product_one:"i-phone"};
const obj_two={product_two:"samsung"};
const product={...obj_one,...obj_two};
console.log(product);//{ product_one: 'i-phone', product_two: 'samsung' }


console.log("---------------spraed with function-----------");

//function
function add(a,b,c) 
{
    const d=a+b+c;
    return d;
}
let num=[1,2,3];//ray and passed with argument then used spread
const output=add(...num);
console.log(output);//6


console.log("-----------spread with String-----------------------------");

//------------spread with String------------
const str="vaishali";
const myarray2=[...str];
console.log(myarray2);/*[
  'v', 'a', 'i',
  's', 'h', 'a',
  'l', 'i'
]*/





