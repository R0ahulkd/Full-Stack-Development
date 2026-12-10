let todo = ["todo1", "todo2", "todo3"];
let progress = ["progress1", "progress2", "progress3"];
let done = ["done1", "done2", "done3"];

let todoCol = document.getElementById("todo");
let progressCol = document.getElementById("progress");
let doneCol = document.getElementById("done");

function renderTodo() {
    todo.forEach((item) => {
    todoCol.innerHTML += `
        <div class="task">
                <p>${item}</p>
                <button>&rarr;</button>
            </div>
        `;
    });
}

function renderProgress() {
    progress.forEach((item) => {
    progressCol.innerHTML += `
        <div class="task">
                <p>${item}</p>
                <button>&rarr;</button>
            </div>
        `;
    });
}

function renderDone() {
    done.forEach((item) => {
    doneCol.innerHTML += `
        <div class="task">
                <p>${item}</p>
                <button>&rarr;</button>
            </div>
        `;
    });
}