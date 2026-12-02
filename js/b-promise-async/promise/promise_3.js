// browserdaki ajax işlemleri için fetch kullanılır.
// fetch, Node.js 18 ve sonraki sürümlerde yerleşik olarak kullanılabilir.
let url_1 = 'https://jsonplaceholder.typicode.com/todos/1'

function my_ajax(url) {
  return fetch(url).then((response) => {
    console.log("fetch ended - success ops");
    if (response.status == 200) {
      return response.json()
    }
    throw 'ERR: ' + response.status
  })
}
let po = my_ajax(url_1); // my_ajax fonksiyonu promise objesi döner.
console.log("promise object is gotten.");
po.then((val) => { console.log(val) })
  .catch((err) => { console.log(err) })
  
  console.log("then catch ended");
/*
https://jsonplaceholder.typicode.com/todos/1
JSONPlaceholder is a free online REST API that you can use
whenever you need some fake data. It's great for tutorials,
testing new libraries, sharing code examples, ...
*/

async function outer1() {
  console.log('program starts...')

  // *** my_ajax 2. kez çağrılıyor ***
  let sv = await my_ajax(url_1)
  console.log(sv)

  console.log('program ends...')
}

outer1()


async function outer2() {
  let num = 1

  await new Promise((resolve, reject) => {
    setTimeout(() => {
      num++
      resolve('whatever...')
    }, 1000)
  })


  console.log(num)
}

outer2();



