let arr = [1, 2, 3, 4, 5];

let map = new Map();

map.set(arr, 'arr set');

// console.log(map.get(arr));

let map2 = new Map([['key1', 'value1'], ['key2', 'value2']]);

// map2.forEach((value, key) => {
//   console.log(key);
// });

// Output of the forEach loop:
// key1
// key2

for (let [key, value] of map2) {
  console.log(key, value);
}

for (let item of map2) {
  console.log(item[0], item[1]);
}

for (let key of map2.keys()) {
  console.log(key);
}

for (let value of map2.values()) {
  console.log(value);
}