//clear interval-execute only u will give count
let count=0;
let id=setInterval(()=> {
    console.log("running... ❤");
    count++;
    if (count===5) {
        clearInterval(id);
    }
},2000);

//running... ❤
//running... ❤
//running... ❤
//running... ❤
//running... ❤