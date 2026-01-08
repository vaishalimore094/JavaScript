//filter------pick only what you need like apply condition >< etc

const myarray=[2,12,34,56,78,45,36,67,80];
//condition-30>number
 const returnfiltervalue=myarray.filter((value,index)=>{//callback function (value index)
   return value>30;
    
});
console.log(returnfiltervalue );//[34, 56, 78, 45,36, 67, 80];