//shallo copy -it works only object not worked nested object
console.log("-----------------method 1----------------");


const obj={product:"iphone",
        prise:234,
};

//shallo copy--------method 1
const obj_product={...obj};
obj.prise="$99";
console.log(obj);//{ product: 'iphone', prise: '$99' }--shallo copy
console.log(obj_product);//{ product: 'iphone', prise: 234 }


//shallo copy--------method 2
console.log("-----------------method 2----old method------------");

const obj1={product:"iphone",
        prise:234,
};


const obj_product1=Object.assign({},obj1);
obj1.prise="$99";
console.log(obj1);//{ product: 'iphone', prise: '$99' }--shallo copy
console.log(obj_product1);//{ product: 'iphone', prise: 234 }



