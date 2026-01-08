//call methos comes with this keyword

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


const alldetails=function(){
    console.log(`product name:-${this.product} prise:-${this.prise}`);
    
};

alldetails.call(product_one);//product name:-samsung prise:-$56
alldetails.call(product_two);//product name:-redmi prise:-$50
alldetails.call(product_three);//product name:-aple prise:-$40
