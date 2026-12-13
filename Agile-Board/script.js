const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
const submitBtn = document.getElementById("submitBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let editTaskId = null;

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function displayTasks() {

    taskList.innerHTML = "";


    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "completed") {
            return task.completed;
        }

        else if (currentFilter === "pending") {
            return !task.completed;
        }

        else {
            return true;
        }

    });

      emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";



    filteredTasks.forEach(function(task) {

        const card = document.createElement("div");

        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed");
        }



        const info = document.createElement("div");

        info.className = "task-info";


        const heading = document.createElement("h3");

        heading.textContent = task.title;


        const status = document.createElement("p");

        status.textContent = task.completed
            ? "Status: Completed"
            : "Status: Pending";


        const priority = document.createElement("span");

        priority.className = "priority " + task.priority;

        priority.textContent = task.priority + " Priority";


        info.appendChild(heading);

        info.appendChild(status);

        info.appendChild(priority);



        const actions = document.createElement("div");

        actions.className = "task-actions";


        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.addEventListener("click", function() {

            toggleTask(task.id);

        });


        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";

        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {

            editTask(task.id);

        });


        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            deleteTask(task.id);

        });


        actions.appendChild(completeBtn);

        actions.appendChild(editBtn);

        actions.appendChild(deleteBtn);



        card.appendChild(info);

        card.appendChild(actions);

        taskList.appendChild(card);

    });



    updateStats();

}



function updateStats() {

    totalTasks.textContent = tasks.length;


    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    const pending = tasks.length - completed;


    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}


taskForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const title = taskInput.value.trim();

    const priority = priorityInput.value;


    if (title === "") {

        errorMessage.textContent = "Please enter a task.";

        return;

    }


    errorMessage.textContent = "";


    if (editTaskId !== null) {


        tasks = tasks.map(function(task) {

            if (task.id === editTaskId) {

                return {

                    ...task,

                    title: title,

                    priority: priority

                };

            }

            return task;

        });


        editTaskId = null;

        submitBtn.textContent = "Add Task";

    }

    else {


        const newTask = {

            id: Date.now(),

            title: title,

            priority: priority,

            completed: false

        };


        tasks.push(newTask);

    }


    saveTasks();

    displayTasks();


    // Reset form

    taskForm.reset();

    priorityInput.value = "Medium";

});


function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {

                ...task,

                completed: !task.completed

            };

        }

        return task;

    });


    saveTasks();

    displayTasks();

}


function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });



    if (editTaskId === id) {

        editTaskId = null;

        taskForm.reset();

        submitBtn.textContent = "Add Task";

    }


    saveTasks();

    displayTasks();

}


function editTask(id) {

    const task = tasks.find(function(task) {

        return task.id === id;

    });


    if (task) {

        taskInput.value = task.title;

        priorityInput.value = task.priority;

        editTaskId = id;

        submitBtn.textContent = "Update Task";

        taskInput.focus();

    }

}


const filterButtons = document.querySelectorAll(".filter-btn");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;


        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        displayTasks();

    });

});


displayTasks();
