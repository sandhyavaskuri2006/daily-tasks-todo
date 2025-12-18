// DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage on start
window.onload = loadTasks;

// Add task event
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        addTask(taskText);
        taskInput.value = "";
        saveTask(taskText, false);
    }
});

// Add a new task to the list UI
function addTask(text, completed = false) {
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">Delete</button>
    `;
    if (completed) {
        li.classList.add("completed");
    }

    // Toggle complete
    li.addEventListener("click", (e) => {
        if (e.target.tagName !== "BUTTON") {
            li.classList.toggle("completed");
            updateStorage();
        }
    });

    // Delete
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        updateStorage();
    });

    taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(text, completed) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text, completed });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update all tasks in localStorage
function updateStorage() {
    const tasks = [];
    taskList.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTask(task.text, task.completed));
}
