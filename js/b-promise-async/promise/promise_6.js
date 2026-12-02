
let po = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve('success value, 2 seconds delay')
    },2000)
})

po
.then((val)=>{
    console.log(val)
})


let result = setTimeout(()=>{
  return 1000;
}, 2000);

console.log("result:",result);