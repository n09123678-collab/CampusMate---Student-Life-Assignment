console.log("Welcome to CampusMate!");

console.log("Your Student Life Assistant is ready.");
function addTask() {
    let task = document.getElementById("taskInput").value;
    let date = document.getElementById("taskDate").value;

    if (task === "") {
        alert("Please enter an assignment!");
        return;
    }

    let li = document.createElement("li");
    li.dataset.date = date;
    let today = new Date();
today.setHours(0, 0, 0, 0);

let dueDate = date ? new Date(date + "T00:00:00") : null;

let status = dueDate && dueDate < today ? "Overdue" : "Pending";

li.textContent = task + " - Due: " + date + " - " + status + " ";

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.onclick = function() {
        li.style.textDecoration = "line-through";
        li.firstChild.textContent = li.firstChild.textContent.replace(/Pending|Overdue/, "Completed");
        updateCounters();
        saveTasks();
    };
    
    let editBtn = document.createElement("button");
editBtn.textContent = "Edit";

editBtn.onclick = function() {
    let newTask = prompt("Enter new assignment name:", task);
    if (newTask !== null && newTask !== "") {
        task = newTask;
    }

    let newDate = prompt("Enter new due date (YYYY-MM-DD):", date);
    if (newDate !== null && newDate !== "") {
        date = newDate;
        li.dataset.date = date;
    }
    

    let status = li.style.textDecoration === "line-through" ? "Completed" : "Pending";

li.firstChild.textContent = task + " - Due: " + date + " - " + status;

updateCounters();
saveTasks();
};
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
        updateCounters();
        saveTasks();
    };

    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";
    updateCounters();
    saveTasks();
}
function updateCounters() {
    let total = document.getElementById("taskList").children.length;

    let completed = document.querySelectorAll(
        "#taskList li[style*='line-through']"
    ).length;

    let pending = total - completed;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("completedCount").textContent = completed;
}
function filterTasks(status) {
    let tasks = document.getElementById("taskList").children;

    for (let i = 0; i < tasks.length; i++) {
        let isCompleted = tasks[i].style.textDecoration === "line-through";

        if (status === "all") {
            tasks[i].style.display = "";
        }
        else if (status === "completed" && isCompleted) {
            tasks[i].style.display = "";
        }
        else if (status === "pending" && !isCompleted) {
            tasks[i].style.display = "";
        }
        else {
            tasks[i].style.display = "none";
        }
    }
}
function sortTasks(order) {
    let taskList = document.getElementById("taskList");

    let tasks = Array.from(taskList.children);

    tasks.sort(function(a, b) {
        let dateA = a.dataset.date;
        let dateB = b.dataset.date;

        if (order === "asc") {
            return dateA.localeCompare(dateB);
        } else {
            return dateB.localeCompare(dateA);
        }
    });

    tasks.forEach(function(task) {
        taskList.appendChild(task);
    });
}
function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function(li) {
        tasks.push({
            text: li.firstChild.textContent,
            date: li.dataset.date,
            completed: li.style.textDecoration === "line-through"
        });
    });

    localStorage.setItem("campusTasks", JSON.stringify(tasks));
}
    
