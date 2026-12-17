// const peterHeight = 5.5;

// if (peterHeight >= 5) {
//   console.log("Peter is tall");
// } else {
//   console.log("Peter is short");
// }

// peterHeight >= 5 ? console.log("Peter is tall") : console.log("Peter is short");

// let age = 20;

// function add(a, b) {
//   return a + b;
// }

// console.log("Pure Functions");
// console.log(add(2, 3)); // Always returns 5
// console.log(add(2, 3)); // Still returns 5
// console.log(add(2, 3)); // Still returns 5

// function addImpure(a, b) {
//   age++;
//   return age + a + b;
// }

// console.log("Impure Functions");
// console.log(addImpure(2, 3));
// console.log(addImpure(2, 3));
// console.log(addImpure(2, 3));

let names = ["Ida", "Tracy", "Peter"];
console.log(names);

// names.push("Joe");
names = [...names,"Joe"]

console.log(names);
