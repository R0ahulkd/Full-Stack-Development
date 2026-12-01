let original = {name : "Rahul", age : 22};
let copy = original;

original.name = "Kamal";
original.age = 21;

copy.name = "Ayush";

console.log("Original", original); // Both show Kamal
console.log("Copy", copy);