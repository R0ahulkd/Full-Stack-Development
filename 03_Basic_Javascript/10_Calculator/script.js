let input1 = document.getElementById("input1");
let input2 = document.getElementById("input2");
let result = document.getElementById("result");

console.log("input 1", input1);
console.log("input 2", input2);

function add() {
    let num1 = parseInt(input1.value);
    let num2 = parseInt(input2.value);
    result.textContent = "Result: " + (num1 + num2);
}

function sub(){
    let num1 = parseInt(input1.value);
    let num2 = parseInt(input2.value);
    result.textContent = "Result: " + (num1 + num2);
}

function multiply(){
    let num1 = parseInt(input1.value);
    let num2 = parseInt(input2.value);
    result.textContent = "Result: " + (num1 * num2);
}

function divide(){
    let num1 = parseInt(input1.value);
    let num2 = parseInt(input2.value);
    result.textContent = "Result: " + (num1 / num2);
}

document.getElementById("add-btn").addEventListener("click",add);
document.getElementById("sub-btn").addEventListener("click",sub);
document.getElementById("multiply-btn").addEventListener("click",multiply);
document.getElementById("divide-btn").addEventListener("click",divide);