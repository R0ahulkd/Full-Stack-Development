let arr = [1, 2, 3];
console.log("arr", arr);
console.log(...arr);

let original = {name : "Rahul", age : 22};
let copy = {...original}; // Shallow Copy

original.name = "Kamal";
original.age = 21;

copy.name = "Ayush";

console.log("Original", original); // This show Kamal
console.log("Copy", copy); // This show Ayush