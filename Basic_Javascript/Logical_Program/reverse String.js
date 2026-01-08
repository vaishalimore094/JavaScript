//Reverse String

let s="Vaishali";
let reverse=" ";

for(let i=s.length-1;i>=0;i--)
{
    reverse=reverse+s.charAt(i);
}
console.log("reverse String is"+reverse);

//2nd way

let x="Jayant";
let reverseStr=" ";

for(let i=x.length-1;i>=0;i--)
{
    reverseStr=reverseStr+x[i];
}
console.log("reverse Str is"+reverseStr);