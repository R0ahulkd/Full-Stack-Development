// let parentDiv = document.getElementById("parent");
// console.log("parent", parentDiv);

// console.log("innerHTML", parentDiv.innerHTML);
// parentDiv.innerHTML = "<h2>Bye World!</h2>";
// parentDiv.innerHTML += "<h2>I Am Rahul</h2>";

// console.log("textContent", parentDiv.textContent);
// parentDiv.textContent = "<h1>My name is Rahul</h1>";
// console.log("innerHTML", parentDiv.innerText);

// let parentDiv2 = document.getElementById("parent2");
// console.log("parent", parentDiv2);
// console.log("innerHTML", parentDiv2.innerText);

// let body = document.getElementById("my-body");
// body.innerHTML += "<div>Hi this is the appended text</div>";


let body = document.getElementById("my-body");
let elem = document.createElement("div");
elem.setAttribute("class","my-div");
elem.setAttribute("id","my-div");
elem.textContent = "Hi I am a new dev";
elem.style.backgroundColor = "black";
elem.style.cssText = "color:red; background-color:yellow";
elem.style.cssText += "padding:50px"
console.log(elem);
body.appendChild(elem);