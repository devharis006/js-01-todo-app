const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display saved tasks when page loads
tasks.forEach(task => createTask(task));

// Add Task
addTaskBtn.addEventListener("click", function () {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    createTask(task);

    taskInput.value = "";
});

// Function to create a task
function createTask(task) {
    const li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <button class="editBtn">Edit</button>
        <button class="completeBtn">✔</button>
        <button class="deleteBtn">Delete</button>
    `;

    const taskText = li.querySelector("span");
    const editBtn = li.querySelector(".editBtn");
    const completeBtn = li.querySelector(".completeBtn");
    const deleteBtn = li.querySelector(".deleteBtn");

    // Edit Task
    editBtn.addEventListener("click", function () {
        const updatedTask = prompt("Edit your task:", taskText.innerText);

        if (updatedTask !== null && updatedTask.trim() !== "") {
            const index = tasks.indexOf(taskText.innerText);

            taskText.innerText = updatedTask;
            tasks[index] = updatedTask;

            localStorage.setItem("tasks", JSON.stringify(tasks));
        }
    });

    // Complete Task
    completeBtn.addEventListener("click", function () {
        taskText.classList.toggle("completed");
    });

    // Delete Task
    deleteBtn.addEventListener("click", function () {
        const index = tasks.indexOf(taskText.innerText);

        if (index > -1) {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        }

        li.remove();
    });

    taskList.appendChild(li);
}