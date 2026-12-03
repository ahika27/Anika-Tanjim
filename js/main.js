import { fetchTasks } from "./api.js";

import {
    renderTasks,
    showLoading,
    showError,
    showEmpty,
    showFormMessage
} from "./ui.js";

let tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

async function loadTasks() {

    showLoading();

    try {

        tasks = await fetchTasks();

        renderTasks(tasks);

        if (tasks.length === 0) {
            showEmpty();
        }

    } catch (error) {

        showError(error.message);

    }
}

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        showFormMessage("Please enter a task!");
        return;
    }

    const newTask = {
        userId: 1,
        id: Math.max(0, ...tasks.map(task => task.id)) + 1,
        title: title,
        completed: false
    };

    tasks.push(newTask);

    renderTasks(tasks);

    taskInput.value = "";

    showFormMessage("");

});

taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "complete") {

        tasks = tasks.map(task => {

            if (task.id === taskId) {
                return {
                    ...task,
                    completed: !task.completed
                };
            }

            return task;

        });

    }

    if (action === "delete") {

        tasks = tasks.filter(task => task.id !== taskId);

    }

    renderTasks(tasks);

    if (tasks.length === 0) {
        showEmpty();
    }

});

loadTasks();
