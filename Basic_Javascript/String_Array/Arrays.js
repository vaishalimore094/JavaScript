//Array------------------

//method1--------------Array creation
const myarray=["vaishali","more","ingale","shinde"];

console.log("--------------------length--------------");

let lengtharray=myarray.length;
console.log(lengtharray);//4

//method2-------------came in  after ES6 

 const myarray1=new Array("vaishali","more","ingale","shinde");
 console.log(myarray1);

 console.log("----------------------slice----------");
 
 //slice-----0 1 2 3 4 ---------------------------

 const myarray3=["vaishali","more","ingale","shinde"];
 const mycutarray=myarray3.slice(1,3);
 console.log(mycutarray);//[ 'more', 'ingale' ]

 console.log("----------------------tostring----------");
 
 //tostring -------convert array to string

 const myarray4=["vaishali","more","ingale","shinde"];
 const stringofarray=myarray4.toString();
 console.log(stringofarray + "type  :" +typeof stringofarray);

 console.log("----------------------concat----------");
 
 //concat-------to merge array

 const arrayone=["vaishali","more","ingale","shinde"];
 const arraytwo=[1,23,4,31];
 const thirdarray=arrayone.concat(arraytwo);
 console.log(thirdarray);//[ 'vaishali', 'more', 'ingale', 'shinde', 1, 23, 4, 31 ]

 console.log("-------------------pop& push-------------------------");
 

 //pop push method--------
 //pop-last index element remove
 //push-last index add new elemet

 const namearray=["vaishali","more","ingale","shinde"];
 namearray.pop();
 console.log(namearray);
 namearray.push("hello");
 namearray.push("dev",true,false)
 namearray.pop();
console.log(namearray);

console.log("-------------------shift and unshift-------------------------");
 

 //shift and unshift method--------
 //shift-start index element remove
 //unshift-start index add new elemet

 const namearray1=["vaishali","more","ingale","shinde"];
 namearray1.shift();
 console.log(namearray1);
 namearray1.unshift("skillwala");
 console.log(namearray1);

 console.log("-------------------splice-------------------------");
 //splice-used for oindex exesting and all remove or 2,3,4 remove and add values
 
 const namearray8=["vaishali","more",1234,"ingale","shinde"];
  const splicevalue=namearray8.splice(2,4);//start 0 - 4 values remove
  console.log(splicevalue);//[ 1234, 'ingale', 'shinde' ]

  namearray8.splice(2,1,"Skillwals");
  console.log(namearray8);//[ 'vaishali', 'more', 'Skillwals' ]
  namearray8.splice(2,2,"Skillwals","ok");
  console.log(namearray8);//
  

  



 




 

 
 
 
 
