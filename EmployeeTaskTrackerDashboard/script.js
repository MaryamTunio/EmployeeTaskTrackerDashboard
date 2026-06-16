// script.js
let tasks = [
  { id: 1, title: "Design UI", assignee: "Ali", priority: "High", status: "todo", due: "2026-06-20" },
  { id: 2, title: "Fix bugs", assignee: "Sara", priority: "Medium", status: "progress", due: "2026-06-22" },
  { id: 3, title: "Deploy app", assignee: "John", priority: "Low", status: "done", due: "2026-06-25" }
];

let currentId = 4;

function render() {
  document.getElementById("todo").innerHTML = "";
  document.getElementById("progress").innerHTML = "";
  document.getElementById("done").innerHTML = "";

  const assigneeFilter = document.getElementById("filterAssignee").value;
  const priorityFilter = document.getElementById("filterPriority").value;

  let assignees = new Set(["All"]);

  tasks.forEach(task => {

    assignees.add(task.assignee);

    if (assigneeFilter !== "All" && task.assignee !== assigneeFilter) return;
    if (priorityFilter !== "All" && task.priority !== priorityFilter) return;

    const div = document.createElement("div");
    div.className = `task ${task.priority.toLowerCase()}`;
    div.draggable = true;
    div.id = task.id;

    div.innerHTML = `
      <b>${task.title}</b><br>
      👤 ${task.assignee}<br>
      ⚡ ${task.priority}<br>
      📅 ${task.due}
    `;

    div.addEventListener("dragstart", drag);

    document.getElementById(task.status).appendChild(div);
  });

  let filter = document.getElementById("filterAssignee");
  filter.innerHTML = "";
  assignees.forEach(a => {
    let opt = document.createElement("option");
    opt.value = a;
    opt.textContent = a;
    filter.appendChild(opt);
  });
}

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
  ev.preventDefault();
  let id = ev.dataTransfer.getData("text");

  let task = tasks.find(t => t.id == id);

  if (ev.target.id === "todo") task.status = "todo";
  if (ev.target.id === "progress") task.status = "progress";
  if (ev.target.id === "done") task.status = "done";

  render();
}

function openModal() {
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

function addTask() {
  let title = document.getElementById("title").value;
  let assignee = document.getElementById("assignee").value;
  let priority = document.getElementById("priority").value;
  let due = document.getElementById("due").value;

  tasks.push({
    id: currentId++,
    title,
    assignee,
    priority,
    status: "todo",
    due
  });

  closeModal();
  render();
}

function resetFilters() {
  document.getElementById("filterAssignee").value = "All";
  document.getElementById("filterPriority").value = "All";
  render();
}

document.getElementById("filterAssignee").addEventListener("change", render);
document.getElementById("filterPriority").addEventListener("change", render);

render();