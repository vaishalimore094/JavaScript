//reduce------------
//boll Down Arrays to powerful Results

const myarray=[2,12,34,56,78,45,36,67,80];
//condition-30>number
 const returnreducevalue=myarray.reduce((acc ,value,index)=>{//callback function (value index)
   return acc+ value;
    
});
console.log(returnreducevalue );
//acc-start fromindex =2
//value start from number=12
//acc+value=2+12=14
// acc+value=14+34=48;
// acc+value=48+56 like wise

//----------------------------------
const myarray1=[2,12,34,56,78,45,36,67,80];
//condition-30>number
 const returnreducevalue1=myarray.reduce((acc ,value,index)=>{//callback function (value index)
   return acc+ value;
    
},78);
console.log(returnreducevalue1);

//acc=78 value=2---78+2=80;
//acc=80 value=12=92;
//acc=90 value=34=........likewise

//example----------------------------------------------
const user= [{name:"Dev",id:1},
             {name:"aman",id:2},
    ];
    const userobj=user.reduce((acc,value,index)=>{
             acc[value.id]=value.name;
             return acc;
    },{});
    console.log(userobj);
    
    
    