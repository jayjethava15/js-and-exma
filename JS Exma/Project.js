let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

const form = document.getElementById("taskForm");
const btn = document.getElementById("submitBtn");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const desc = document.getElementById("desc").value.trim();
    const date = document.getElementById("date").value;
    const priority = document.getElementById("priority").value;

    if (title === "" || date === "") {
        alert(" Title and Date are required!");
        return;
    }

    if (editId) {
        tasks = tasks.map(t =>
            t.id === editId ? { id: editId, title, desc, date, priority } : t
        );
        editId = null;
        btn.innerText = "Add Task";
    } else {
        tasks.push({
            id: Date.now(),
            title,
            desc,
            date,
            priority
        });
    }

    saveTasks();
    displayTasks();
    form.reset();
});

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const filter = document.getElementById("filterPriority").value;
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = tasks.filter(t => {
        return (filter === "all" || t.priority === filter) &&
            t.title.toLowerCase().includes(search);
    });

    if (filtered.length === 0) {
        list.innerHTML = "<p>No tasks found</p>";
        return;
    }

    filtered.forEach(task => {
        const div = document.createElement("div");
        div.className = `task ${task.priority}`;

        div.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.desc}</p>
      <p><b>Due:</b> ${task.date}</p>
      <span class="badge ${task.priority}">${task.priority}</span>

      <div class="actions">
        <button onclick="editTask(${task.id})">Edit</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

        list.appendChild(div);
    });
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    displayTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);

    document.getElementById("title").value = task.title;
    document.getElementById("desc").value = task.desc;
    document.getElementById("date").value = task.date;
    document.getElementById("priority").value = task.priority;

    editId = id;
    btn.innerText = "Update Task";
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("filterPriority").addEventListener("change", displayTasks);
document.getElementById("search").addEventListener("input", displayTasks);

displayTasks();