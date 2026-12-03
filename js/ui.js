const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const emptyMessage = document.getElementById("empty-message");
const formMessage = document.getElementById("form-message");

export function renderTasks(tasks) {
    taskList.innerHTML = "";

    loadingMessage.hidden = true;
    errorMessage.hidden = true;
    emptyMessage.hidden = true;
    const completedTasks = tasks.filter(task => task.completed).length;

    taskCount.textContent = `${completedTasks} of ${tasks.length} completed`;

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.title;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.dataset.action = "complete";
        completeButton.dataset.id = task.id;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

export function showLoading() {
    loadingMessage.hidden = false;
    errorMessage.hidden = true;
    emptyMessage.hidden = true;
}

export function showError(message) {
    loadingMessage.hidden = true;
    errorMessage.hidden = false;
    emptyMessage.hidden = true;

    errorMessage.textContent = message;
}

export function showEmpty() {
    loadingMessage.hidden = true;
    errorMessage.hidden = true;
    emptyMessage.hidden = false;
}

export function showFormMessage(message) {
    formMessage.textContent = message;
}
