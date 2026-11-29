// <!DOCTYPE html><html lang="en"><head><title>Promise</title></head><body>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/axios/0.19.0/axios.js"></script>    
// <script>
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
    return true;
}).then((val)=>{console.log(val)})
.catch(function (error) {
    console.log(error);
})


/*
JSONPlaceholder is a free online REST API that you can use 
whenever you need some fake data. It's great for tutorials, 
testing new libraries, sharing code examples, ...
*/