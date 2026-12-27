const tasks = [];
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const empty = document.getElementById("taskEmpty");
const message = document.getElementById("taskMessage");

function renderTasks() {
  list.innerHTML = "";
  empty.hidden = tasks.length > 0;
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "danger";
    button.textContent = "Delete";
    button.setAttribute("aria-label", `Delete ${task}`);
    button.addEventListener("click", () => {
      tasks.splice(index, 1);
      message.textContent = "";
      renderTasks();
    });
    li.append(span, button);
    list.appendChild(li);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const task = input.value.trim();
  if (!task) { message.textContent = "Please enter a task."; return; }
  tasks.push(task);
  input.value = "";
  message.textContent = "";
  renderTasks();
  input.focus();
});
document.getElementById("clearTasks").addEventListener("click", () => {
  tasks.length = 0;
  message.textContent = "All tasks cleared.";
  renderTasks();
});
renderTasks();
