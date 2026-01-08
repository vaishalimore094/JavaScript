//String-------datatype ""-----------------------------------------------
let text="I love india";
console.log(text +"type   :-"+ typeof text);

console.log("-----------length--------------------------")
//string methods---

//1.Length----conunt space as well---------------

console.log(text.length);

console.log("--------------trim-----------------------")

//trim--start and end remove white space--------------

 let text1="  I love Myself1  ";
let texttrim=text1.trim();
console.log(text1 + "length  :" +text1.length);
console.log(texttrim+ "length :" +texttrim.length);

console.log("------------trimstart-------------------------");

//trimstart------remove start space
let text2="        I love myself1     ";
console.log(text2.length);
let trimstarttext=text2.trimStart();
console.log(trimstarttext+" startlength   :" +trimstarttext.length);

console.log("-----------------trim last--------------------")
// trimEnd----------------to remove end space

 let trimlastText=text2.trimEnd();
 console.log(trimlastText+ " lastength :"+trimlastText.length);

 console.log("-------------uppercase & lowercase---------------------------s");

 //uppercase & lowercase --------to convert uppercase &lower case

 let name="Vaishali More";

 console.log(name.toUpperCase());
 console.log(name.toLowerCase());
 
 console.log("--------------------------slice---------");

 //slice-----------to cut special character and get------------
 let name1="Vaishali More";

 console.log( name1.length);
 let cutname=name1.slice(0,10);
 console.log(cutname);

 console.log("-------------replace--------------------------------");

 //replace------to replace
 let name2="Vaishali More";
  let replacevalue=name2.replace("More","ingale");
  console.log(replacevalue);
  //replace all ---
  console.log("-------------replaceall--------------------------------");

 //replace------to replace
 let name3="Vaishali More More";
  let replaceallvalue=name3.replaceAll("More","ingale");
  console.log(replaceallvalue);//Vaishali ingale ingale

  console.log("-------------CharAt()--------------------------------");

 //CharAt()------access specific value--start frm index
 let acceschar="Vaishali More More";
  let acessvalue=acceschar.charAt(3)
  console.log(acessvalue);//s

  console.log("-------------concat--------------------------------");

 //concat-----merge two string
 let firstname="Vaishali ";
 let lastname="More"
  let fullname=firstname.concat(lastname)
  console.log(fullname);//vaishali more

  console.log("-------------includes--------------------------------");
  //concat-----return boolen check this value presence in this string
  //it consider uppercse and lowercase as well

 let fullname1="Vaishali More ";
 
  let Hasvalue=fullname1.includes("Mo")
  console.log(Hasvalue);//true
  

 


 
 

 
 
 
