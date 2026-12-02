// <!DOCTYPE html><html lang="en"><head><title>Promise</title></head><body>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/axios/0.19.0/axios.js"></script>    
// <script>
// axios'u root'daki (proje dizinindeki) node_modules'tan alır (üst dizinlerde arar)
const axios = require('axios');

axios.get('https://jsonplaceholder.typicode.com/todos/1')
.then(function (response) {
    console.log(response.data)
    console.log('status: ', response.status)
    return axios.get('https://jsonplaceholder.typicode.com/todos/2')
})
.then(function (response) {
    console.log(response.data)
    return axios.get('https://jsonplaceholder.typicode.com/todos/3')
})
.then(function (response) {
    console.log(response.data)
    //return axios.get('https://jsonplaceholder.typicode.com/todos/3')
    return 'done';
}).then((val)=>{console.log(val)})
.catch(function (error) {
    console.log(error);
})

// metod sarmalları asenkron şekilde çalışır.(to_comment?)


/*
JSONPlaceholder is a free online REST API that you can use 
whenever you need some fake data. It's great for tutorials, 
testing new libraries, sharing code examples, ...
*/

/* Output: id'si 1, 2, 3 olan todo'lar çekiliyor

{ userId: 1, id: 1, title: 'delectus aut autem', completed: false }
status:  200
{
  userId: 1,
  id: 2,
  title: 'quis ut nam facilis et officia qui',
  completed: false
}
{ userId: 1, id: 3, title: 'fugiat veniam minus', completed: false }
done

*/