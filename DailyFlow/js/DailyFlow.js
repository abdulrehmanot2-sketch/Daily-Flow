
// Load saved tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("task")) || [];

// Support tasks saved by the older version as plain text strings.
tasks = tasks.map(function (task, index) {
    if (typeof task === "string") {
        return {
            id: Date.now() + index,
            text: task,
            completed: false
        };
    }

    return {
        id: task.id ?? (Date.now() + index),
        text: task.text ?? "",
        completed: Boolean(task.completed)
    };
});

// HTML Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("text");
const taskList = document.getElementById("result");

// Show Current Date
const dateElement = document.getElementById("currentDate");

dateElement.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
});

// Save Tasks
function saveTasks() {
    localStorage.setItem("task", JSON.stringify(tasks));
}

// Add Task
taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        text: task,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    displayTasks();

});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">✦</div>
                <h3>Nothing on your list yet</h3>
                <p>Add a task and make today productive.</p>
            </div>
        `;

    } else {

        tasks.forEach(function (task) {

            const li = document.createElement("li");

            if (task.completed) {
                li.classList.add("completed");
            }

            const left = document.createElement("div");
            left.className = "task-left";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = task.completed;

            checkbox.addEventListener("change", function () {
                toggleTask(task.id);
            });

            const span = document.createElement("span");
            span.className = "task-text";
            span.textContent = task.text;

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "delete-btn";
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", function () {
                deleteTask(task.id);
            });

            left.appendChild(checkbox);
            left.appendChild(span);

            li.appendChild(left);
            li.appendChild(deleteBtn);

            taskList.appendChild(li);

        });

    }

    updateStats();

}

// Complete / Uncomplete Task
function toggleTask(id) {

    tasks = tasks.map(function (task) {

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

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveTasks();
    displayTasks();

}

// Update Counters and Progress
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;

    const remaining = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("remainingTasks").textContent = remaining;

    document.getElementById("progressText").textContent = percentage + "%";

    document.getElementById("progressBar").style.width = percentage + "%";

}

// Initial Display
displayTasks();
