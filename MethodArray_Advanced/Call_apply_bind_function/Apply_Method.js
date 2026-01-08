//apply method---------------
//cannot pass directly arguments need to arraylist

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


//alldetails.apply(product_one,"vaishali","vm@123");//error--TypeError: CreateListFromArrayLike called on non-object

alldetails.apply(product_one,["vaishali","vm@123"]);//product name:-samsung prise:-$56 User:-vaishali Pass:-vm@123

