let original = {
    name : "Rahul",
    age : 22,
    skills : {
        coding: ["js", "java"],
        speaks: ["English"]
    }
};
    
let originalString = JSON.stringify(original);
console.log(JSON.stringify(original)); // Create String of Object
let copy = JSON.parse(originalString);

original.name = "Kamal";
original.skills.coding = null;
original.skills.speaks = "english";

copy.name = "Ayush";

console.log("Original", original); 
console.log("Copy", copy);