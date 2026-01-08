//objects---------------------------------
//syntax-
// -------const obj={ name:"Vaishali",age:30,};
//        console.log(obj);

const obj={ name:"Vaishali",
            age:30, 
            num:[1,2,3,4,5],
               alldetails:function(city)//
               {
                //console.log(this);
                //console.log(`Hello ${obj.name} age :-${obj.age} city:-${city}`);
                
                console.log(`Hello ${this.name} age :-${this.age} city:-${city}`);//this used for current content
                
               },
               address:{
                city:"solapur",//----nested object
                pincode: 1234,
               }
               
};
    obj.alldetails("pune");

//print perticular obj---

    console.log(obj.age);//30  

    console.log(obj["name"]);//vaishali 

    //--nested obj access
    console.log(obj.address.pincode);//1234
    
    //replace pincode-----------------

    obj.address.pincode="dev";
    console.log(obj.address.pincode);//dev
    
    //delet perticular obj------------------------
    
    delete obj.address.city;
    console.log(obj)
    //output{
 /* name: 'Vaishali',
  age: 30,
  num: [ 1, 2, 3, 4, 5 ],
  alldetails: [Function: alldetails],
  address: { pincode: 'dev' }
}*/


    
    
    
//templating----------------very imp

let username="vaishali";
let userage=12;
//console.log("hello"+username);
console.log(`hello ${username} age :-${userage}`);//hello vaishali age :-12



