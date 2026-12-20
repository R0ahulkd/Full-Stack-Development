let todo = ["todo1", "todo2", "todo3"];
let progress = ["progress1", "progress2", "progress3"];
let done = ["done1", "done2", "done3"];

let todoCol = document.getElementById("todo");
let progressCol = document.getElementById("progress");
let doneCol = document.getElementById("done");

function renderTodo() {
    todoCol.innerHTML = "<h1>Todo</h1>";
    todo.forEach((item, index) => {
        todoCol.innerHTML += `
        <div class="task todo">
                <p>${item}</p>
                <button onclick=shiftToRight('todo',${index})>&rarr;</button>
            </div>
        `;
    });
}

function renderProgress() {
    progressCol.innerHTML = "<h1>Progress</h1>";
    progress.forEach((item, index) => {
        progressCol.innerHTML += `
        <div class="task progress">
                <p>${item}</p>
                <button onclick=shiftToLeft('progress',${index})>&larr;</button>
                <button onclick=shiftToRight('progress',${index})>&rarr;</button>
            </div>
        `;
    });
}

function renderDone() {
    doneCol.innerHTML = "<h1>Done</h1>";
    done.forEach((item, index) => {
        doneCol.innerHTML += `
        <div class="task done">
                <p>${item}</p>
                <button onclick=shiftToLeft('done',${index})>&larr;</button>
            </div>
        `;
    });
}

function shiftToRight(colName, index) {
    if (colName === "todo") {
        let itemToBePushed = todo[index];
        todo = todo.filter((item, i) => i !== index);
        console.log("Array after removal of item", todo, itemToBePushed);
        renderTodo();
        progress.push(itemToBePushed);
        renderProgress();
    }
    else if (colName === "progress") {
        let itemToBePushed = progress[index];
        progress = progress.filter((item, i) => i !== index);
        console.log("Array after removal of item", progress, itemToBePushed);
        renderProgress();
        done.push(itemToBePushed);
        renderDone();
    }
}

function shiftToLeft(colName, index) {
    if (colName === "done") {
        let itemToBePushed = done[index];
        todo = done.filter((item, i) => i !== index);
        console.log("Array after removal of item", todo, itemToBePushed);
        renderDone();
        progress.push(itemToBePushed);
        renderProgress();
    }
    else if (colName === "progress") {
        let itemToBePushed = progress[index];
        progress = progress.filter((item, i) => i !== index);
        console.log("Array after removal of item", progress, itemToBePushed);
        renderProgress();
        todo.push(itemToBePushed);
        renderTodo();
    }
}

renderTodo();
renderProgress();
renderDone();