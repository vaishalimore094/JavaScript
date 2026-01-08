//call methos comes with this keyword
//arraow function not work in this function
//qwe can pass argument directly no need array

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


const alldetails=function(user,pass){
    console.log(`product name:-${this.product} prise:-${this.prise} User:-${user} Pass:-${pass}`);
    
};

alldetails.call(product_one,"vaishali","vm@123");//product name:-samsung prise:-$56 User:-vaishali Pass:-vm@123
