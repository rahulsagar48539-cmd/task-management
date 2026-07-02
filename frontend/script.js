const API = "http://localhost:3000";

// =======================
// Register User
// =======================
async function register() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch(API + "/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();

    alert(data.message);

    if (response.ok) {
        window.location.href = "login.html";
    }
}

// =======================
// Login User
// =======================
async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch(API + "/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();

    if (response.ok) {

        localStorage.setItem("token", data.token);

        alert(data.message);

        window.location.href = "dashboard.html";

    } else {

        alert(data.message);
    }
}

// =======================
// Add Task
// =======================
async function addTask() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    const token = localStorage.getItem("token");

    const response = await fetch(API + "/tasks", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },

        body: JSON.stringify({
            title,
            description
        })

    });

    const data = await response.json();

    if (response.ok) {

        alert("Task Added");

        document.getElementById("title").value = "";
        document.getElementById("description").value = "";

        loadTasks();

    } else {

        alert(data.error || data.message);

    }

}

// =======================
// Load Tasks
// =======================
async function loadTasks() {

    const token = localStorage.getItem("token");

    const response = await fetch(API + "/tasks", {

        headers: {
            "Authorization": token
        }

    });

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    if (!taskList) return;

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
        <div class="task">

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p><strong>Status:</strong> ${task.status}</p>

            <button onclick="editTask('${task._id}','${task.title}','${task.description}')">
                Edit
            </button>

            <button onclick="completeTask('${task._id}')">
                Complete
            </button>

            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>

        </div>
        `;

    });

}

// =======================
// Edit Task
// =======================
async function editTask(id, oldTitle, oldDescription) {

    const title = prompt("Enter New Title", oldTitle);

    if (title === null) return;

    const description = prompt("Enter New Description", oldDescription);

    if (description === null) return;

    const token = localStorage.getItem("token");

    const response = await fetch(API + "/tasks/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },

        body: JSON.stringify({
            title,
            description
        })

    });

    const data = await response.json();

    if (response.ok) {

        alert("Task Updated");

        loadTasks();

    } else {

        alert(data.error || data.message);

    }

}

// =======================
// Complete Task
// =======================
async function completeTask(id) {

    const token = localStorage.getItem("token");

    const response = await fetch(API + "/tasks/" + id + "/complete", {

        method: "PATCH",

        headers: {
            "Authorization": token
        }

    });

    const data = await response.json();

    if (response.ok) {

        alert("Task Completed");

        loadTasks();

    } else {

        alert(data.error || data.message);

    }

}

// =======================
// Delete Task
// =======================
async function deleteTask(id) {

    const token = localStorage.getItem("token");

    await fetch(API + "/tasks/" + id, {

        method: "DELETE",

        headers: {
            "Authorization": token
        }

    });

    alert("Task Deleted");

    loadTasks();

}

// =======================
// Logout
// =======================
function logout() {

    localStorage.removeItem("token");

    window.location.href = "login.html";

}

// =======================
// Auto Load Tasks
// =======================
if (window.location.pathname.includes("dashboard.html")) {

    loadTasks();

}