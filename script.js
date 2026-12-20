console.log("Welcome to CampusMate!");
console.log("Your Student Life Assistant is ready.");

let tasks = [];
let currentFilter = "all";
let sortOrder = "asc";

// SAVE ASSIGNMENTS
function saveTasks() {
    localStorage.setItem("campusTasks", JSON.stringify(tasks));
}

// LOAD ASSIGNMENTS
function loadTasks() {
    try {
        let savedTasks = JSON.parse(
            localStorage.getItem("campusTasks")
        ) || [];

        tasks = savedTasks.map(function(item) {
            return {
                name: item.name ||
                    (item.text ? item.text.split(" - Due: ")[0] : ""),
                date: item.date || "",
                completed: item.completed || false
            };
        });

    } catch (error) {
        tasks = [];
        console.log("Could not load saved assignments.");
    }

    renderTasks();
}

// ADD ASSIGNMENT
function addTask() {
    let taskName = document.getElementById("taskInput").value.trim();
    let taskDate = document.getElementById("taskDate").value;

    if (taskName === "") {
        alert("Please enter an assignment!");
        return;
    }

    tasks.push({
        name: taskName,
        date: taskDate,
        completed: false
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";

    saveTasks();
    renderTasks();
}

// DISPLAY ASSIGNMENTS
function renderTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let sortedTasks = [...tasks];

    sortedTasks.sort(function(a, b) {
        let dateA = a.date || "9999-12-31";
        let dateB = b.date || "9999-12-31";

        return sortOrder === "asc"
            ? dateA.localeCompare(dateB)
            : dateB.localeCompare(dateA);
    });

    sortedTasks.forEach(function(task) {

        if (currentFilter === "completed" && !task.completed) return;
        if (currentFilter === "pending" && task.completed) return;

        let li = document.createElement("li");

        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let dueDate = task.date
            ? new Date(task.date + "T00:00:00")
            : null;

        let status = task.completed
            ? "Completed"
            : dueDate && dueDate < today
                ? "Overdue"
                : "Pending";

        let taskText = document.createTextNode(
            task.name + " - Due: " +
            (task.date || "Not set") + " - " + status + " "
        );

        li.appendChild(taskText);

        if (task.completed) {
            li.style.textDecoration = "line-through";
        }

        // COMPLETE BUTTON
        let completeBtn = document.createElement("button");
        completeBtn.textContent = "Complete";

        completeBtn.onclick = function() {
            task.completed = true;
            saveTasks();
            renderTasks();
        };

        // EDIT BUTTON
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            let newName = prompt(
                "Enter new assignment name:",
                task.name
            );

            if (newName === null) return;
            if (newName.trim() === "") return;

            let newDate = prompt(
                "Enter new due date (YYYY-MM-DD):",
                task.date
            );

            if (newDate === null) return;

            task.name = newName.trim();
            task.date = newDate;

            saveTasks();
            renderTasks();
        };

        // DELETE BUTTON
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            tasks.splice(tasks.indexOf(task), 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(completeBtn);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    updateCounters();
}

// UPDATE DASHBOARD
function updateCounters() {
    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pending = total - completed;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("completedCount").textContent = completed;
}

// FILTER ASSIGNMENTS
function filterTasks(status) {
    currentFilter = status;
    renderTasks();
}

// SORT ASSIGNMENTS
function sortTasks(order) {
    sortOrder = order;
    renderTasks();
}

// LOAD SAVED DATA WHEN WEBSITE OPENS
loadTasks();
