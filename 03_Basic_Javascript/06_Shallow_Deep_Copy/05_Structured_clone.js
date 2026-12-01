let original = {
    name : "Rahul",
    age : 22,
    skills : {
        coding: ["js", "java"],
        speaks: ["English"]
    }
};
    
let copy = structuredClone(original);

original.name = "Kamal";
original.skills.coding = null;
original.skills.speaks = "english";

copy.name = "Ayush";

console.log("Original", original); 
console.log("Copy", copy);