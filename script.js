const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const filter = document.getElementById("filter");
const count = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");

let tasks = JSON.parse(localStorage.getItem("campusTasks") || "[]");

function saveTasks() {
  localStorage.setItem("campusTasks", JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = "";
  const visibleTasks = tasks.filter(task => {
    if (filter.value === "active") return !task.completed;
    if (filter.value === "completed") return task.completed;
    return true;
  });

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task${task.completed ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as completed`);
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, deleteButton);
    list.appendChild(item);
  });

  const remaining = tasks.filter(task => !task.completed).length;
  count.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
  emptyState.hidden = visibleTasks.length > 0;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text, completed: false });
  saveTasks();
  renderTasks();
  form.reset();
  input.focus();
});

filter.addEventListener("change", renderTasks);
renderTasks();
