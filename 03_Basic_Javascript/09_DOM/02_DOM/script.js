// let parentDiv = document.getElementById("parent");
// console.log(parentDiv.children);

// for(var i = 0; i < parentDiv.children.length; i++) {
//     console.log(parentDiv.children[i].textContent);
// }

// let child1Div = document.getElementById("child1");
// console.log(child1Div);
// console.log(child1Div.nextElementSibling);
// console.log(child1Div.nextElementSibling.nextElementSibling);

// console.log(child1Div.nextElementSibling.previousElementSibling);

// console.log(child1Div.firstChild);

// console.log(parentDiv.lastElementChild);
// console.log(parentDiv.childElementCount);

// Different Ways to select Element
let elem = document.getElementById("child1");
console.log(elem);

let elem2 = document.querySelector("#child1");
console.log(elem2);

let elem3 = document.getElementsByTagName("div");
console.log(elem3);