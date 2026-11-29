
let arr = [1, 2, 3, 4, 5, 1, 3];

let set = new Set(arr);
set.add(6);
set.delete(3);

console.log(set);

console.log(set.has(2)); // true
console.log(set.has(3)); // false

console.log(set.size); // 5

console.log("");

for (let item of set) {
  console.log(item);
}

set.clear();

console.log(set); // Set(0) {}

// set remembers insertion order

let set2 = new Set([3, 1, 4, 2]);

for (let item of set2) {
  console.log(item);
}

console.log("");

set2.forEach((vaule, key, refSet) => {
  console.log(key + ' ' + vaule);
});

let list1 = ['Toyota', 'Honda', 'Ford'];
let list2 = ['Toyota', 'BMW', 'Honda'];

let bothlist = [...list1, ...list2];

let union = new Set(bothlist);
console.log("Union: ", union); // Set(4) {'Toyota', 'Honda', 'Ford', 'BMW'}

let arrUnion = [...union];

let set3 = new Set(list1);
let set4 = new Set(list2);

let intersection = new Set([...set3].filter(x => set4.has(x)));
console.log("Intersection: ", intersection); // Set(2) {'Toyota', 'Honda'}

let difference = new Set([...set3].filter(x => !set4.has(x)));
console.log("Difference: ", difference); // Set(1) {'Ford'}