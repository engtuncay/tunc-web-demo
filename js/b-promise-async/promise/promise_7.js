
let objResult = {};

let po1 = new Promise((resolve,reject)=>{
    console.log("po1-executing");
    setTimeout(()=>{ 
        objResult.po1 = 'po1: success';
        resolve('po1: success') 
    },3000)
})
let po2 = new Promise((resolve,reject)=>{
    setTimeout(()=>{ 
        objResult.po2 = 'po2: FAILURE';
        reject('po2: FAILURE') },1000)
})
let po3 = new Promise((resolve,reject)=>{
    setTimeout(()=>{ 
        objResult.po3 = 'po3: success';
        resolve('po3: success') },2000)
})

let arr = [po1,po2,po3]

// arr.forEach((po)=>{
//     po
//     .then((val)=>{console.log(val)})
//     .catch((err)=>{console.log(err)})
// // })

// En hızlı tamamlanan promise'i döner, diğerleri beklenmez
// let fastest = Promise.race(arr)
// fastest
// .then((val)=>{console.log(val)})
// .catch((err)=>{console.log(err)})

// Tüm promise'lerin durumunu bekler ve sonuçları döner
// Promise.allSettled(arr)
// .then((val)=>{
//     val.forEach((item)=>{
//         console.log(item.value || item.reason)
//     })
// })


// Tüm promise'ler başarılı olursa sonuçları döner, herhangi biri başarısız olursa catch bloğu çalışır
// Promise.all(arr)
// .then((val)=>{
//     val.forEach((item)=>{
//         console.log(item)
//     })
// })
// .catch((err)=>{
//     console.log('Error in one of the promises:')
//     console.log(err)
// })

// console.log('objResult:', objResult);

/* 
objResult: {}
Error in one of the promises:
po2: FAILURE
*/
