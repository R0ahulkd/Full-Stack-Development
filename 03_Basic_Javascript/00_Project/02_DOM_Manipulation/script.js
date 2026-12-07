const countEl = document.getElementById("count");
let errorEl = document.getElementById("error");
const decBtn = document.getElementById("decrement");
const incBtn = document.getElementById("increment");
const clearBtn = document.getElementById("clear");

let count = 1;

function update() {
    countEl.textContent = count;

    if(count == 0) {
        clearBtn.classList.add("hidden");
        errorEl.classList.remove("hidden");
    } else {
        clearBtn.classList.remove("hidden");
        errorEl.classList.add("hidden");
    }
}

incBtn.addEventListener("click", () => {
    count++;
    update();
});

decBtn.addEventListener("click", () => {
    if(count > 0) {
        count--;
    }
    update();
});

clearBtn.addEventListener("click", () => {
    count = 0;
    update();
});