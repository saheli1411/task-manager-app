const API_URL = 'http://localhost:5000/api/tasks';
document.addEventListener('DOMContentLoaded', fetchTasks);
let editTaskId = null;

async function fetchTasks() {
  const response = await fetch(API_URL);
  const tasks = await response.json();

  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const div = document.createElement('div');
    div.innerHTML = `
      <h4>${task.title}</h4>
      <p>${task.description || ''}</p>
      <select onchange="updateStatus('${task._id}', this.value)">
      <option ${task.status === 'Pending' ? 'selected' : ''}>Pending</option>
      <option ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
      <option ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
      </select>
      <button onclick="editAndToggle('${task._id}', '${task.title}', '${task.description}', '${task.status}')">Update Task</button>
      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;
    taskList.appendChild(div);
  });
}
document.getElementById('taskForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const task = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    status: document.getElementById('status').value
  };
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
  e.target.reset();
});
document.getElementById('taskForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const task = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    status: document.getElementById('status').value
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
  e.target.reset();
});
async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
}
async function updateStatus(id, status) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
}
async function editAndToggle(id, title, description, currentStatus) {
  // 1️⃣ Toggle status
  const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  });

  // 2️⃣ Load data into form for editing
  editTaskId = id;

  document.getElementById("title").value = title;
  document.getElementById("description").value = description;
  document.getElementById("status").value = newStatus;

  document.getElementById("submitBtn").innerText = "Update Task";

  // 3️⃣ Refresh list
}
const statusBadge = document.createElement("span");
statusBadge.classList.add("status-badge");
if (task.status === "Pending") {
  statusBadge.classList.add("pending");
  statusBadge.innerText = "Pending";
} 
else if (task.status === "In Progress") {
  statusBadge.classList.add("in-progress");
  statusBadge.innerText = "In Progress";
} 
else {
  statusBadge.classList.add("completed");
  statusBadge.innerText = "Completed";
}
