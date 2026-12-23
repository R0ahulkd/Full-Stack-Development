document.addEventListener("DOMContentLoaded", () => {
    console.log("Hi 1");
})

window.addEventListener("load", () => {
    console.log("Hi 3");
})

console.log("Hi 2");

document.addEventListener("keydown", (e) => {
    console.log("Key : ", e);
})