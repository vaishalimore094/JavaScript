//DeStructuring--------------------------------
//basically array or object remove value know as destructuring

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

    //destrcturing----------------------------------------
    
    const{name,age,address:{city,pincode}}=obj;
    console.log(name);
    console.log(age);
    //console.log(address);--not defined due to nasted obj
    console.log(city);
    console.log(pincode);



    //array------------
    const myarray=[1,"devanshu","pune"];
    //console.log(myarray[2]);--by using array access
    
    const[num,uname,ucity]=myarray;
    console.log(num);//1
    console.log(uname);//devanshu
    console.log(ucity);//pune

    
    
    
    
