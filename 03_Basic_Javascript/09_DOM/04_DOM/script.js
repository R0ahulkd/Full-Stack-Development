function ChangeBackground() {
    let bg = document.getElementById("body");
    bg.style.backgroundColor = "aqua";
}

let myBtn = document.getElementById("btn");

myBtn.addEventListener("click", ChangeBackground); // Second Method
myBtn.addEventListener("click", (e) => { // e is just pointer event it work without that it is for understanding
    console.log("Clicked!!!",e.target);
})

myBtn.addEventListener("mousedown", () => {
    console.log("Mouse Down !!!");
})

myBtn.addEventListener("mouseup", () => {
    console.log("Mouse Up !!!");
})

myBtn.addEventListener("dblclick", () => {
    console.log("Double Click !!!");
})