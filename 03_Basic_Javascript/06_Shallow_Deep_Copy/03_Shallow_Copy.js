let original = {
    name : "Rahul",
    age : 22,
    skills : {
        coding: ["js", "java"],
        speaks: ["English"]
    }
};
    
let copy = {...original};

original.name = "Kamal";
original.skills.coding = null; //This change both copy and original
original.skills.speaks = "english"

copy.name = "Ayush";

console.log("Original", original); 
console.log("Copy", copy);