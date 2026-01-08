//bind method-------------------------------------------------
//its bound one function or return one function 
//need to store in variable
const alldetails=function(user,pass){
    console.log(`product name:-${this.product} prise:-${this.prise} User:-${user} Pass:-${pass}`);
    
};

const product_one={product:"samsung",prise:"$56",
            adress:{
                        city:"pune",
                        pincode:1234,
                    },
            };

//----------------------------------------------------------------------------------------------

const product_two={product:"redmi",prise:"$50",
            adress:{
                     city:"solapur",
                       pincode:3456,

        },
};


//-----------------------------------------------------------------------------------------------
const product_three={product:"aple",prise:"$40",
                adress:{
                         city:"latur",
                        pincode:4653,

            },
};


//alldetails.call(product_one,"vaishali","vm@123");//product name:-samsung prise:-$56 User:-vaishali Pass:-vm@123

//alldetails.apply(product_one,["vaishali","vm@123"]);//product name:-samsung prise:-$56 User:-vaishali Pass:-vm@123

//alldetails.bind(product_two);--------no value need to store varible


/*const returnvalue=alldetails.bind(product_two);
console.log(returnvalue);//[Function: bound alldetails]
returnvalue();//product name:-redmi prise:-$50 User:-undefined Pass:-undefined*/


const returnvalue=alldetails.bind(product_two,"vaishali","vm@768");
 returnvalue();//product name:-redmi prise:-$50 User:-vaishali Pass:-vm@768