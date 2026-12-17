const STORAGE_KEY = "taskflow-tasks-v1";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyCopy = document.querySelector("#empty-copy");
const formMessage = document.querySelector("#form-message");
const filterButtons = document.querySelectorAll("[data-filter]");
const clearCompletedButton = document.querySelector("#clear-completed");
const editDialog = document.querySelector("#edit-dialog");
const editForm = document.querySelector("#edit-form");
const editInput = document.querySelector("#edit-input");

let tasks = loadTasks();
let currentFilter = "all";
let editingTaskId = null;

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (!savedTasks) return [];
    const parsedTasks = JSON.parse(savedTasks);
    if (!Array.isArray(parsedTasks)) return [];

    return parsedTasks
      .filter((task) => task && typeof task.id === "string" &&
        typeof task.text === "string" && typeof task.completed === "boolean")
      .map((task) => ({
        id: task.id,
        text: task.text,
        completed: task.completed,
        createdAt: task.createdAt || Date.now()
      }));
  } catch (error) {
    console.warn("Could not load saved tasks:", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
    showMessage("Your browser could not save the tasks. Check storage settings.");
  }
}

function showMessage(message = "") {
  formMessage.textContent = message;
}

function createTask(text) {
  return {
    id: (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
    createdAt: Date.now()
  };
}

function addTask(text) {
  tasks.unshift(createTask(text));
  saveTasks();
  render();
}

function updateTask(id, updates) {
  tasks = tasks.map((task) => task.id === id ? { ...task, ...updates } : task);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

function getVisibleTasks() {
  if (currentFilter === "pending") return tasks.filter((task) => !task.completed);
  if (currentFilter === "completed") return tasks.filter((task) => task.completed);
  return tasks;
}

function updateStatistics() {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  document.querySelector("#total-count").textContent = tasks.length;
  document.querySelector("#pending-count").textContent = pending;
  document.querySelector("#completed-count").textContent = completed;
  document.querySelector("#list-count").textContent =
    `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  document.querySelector("#footer-progress").textContent = tasks.length === 0
    ? "You’ve got this. One step at a time."
    : pending === 0
      ? "Amazing! You’ve completed everything."
      : `${pending} ${pending === 1 ? "task" : "tasks"} left. Keep going!`;
  clearCompletedButton.disabled = completed === 0;
  clearCompletedButton.style.opacity = completed === 0 ? ".45" : "1";
}

function makeTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item${task.completed ? " completed" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark "${task.text}" as ${task.completed ? "pending" : "completed"}`);
  checkbox.addEventListener("change", () => {
    updateTask(task.id, { completed: checkbox.checked });
  });

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "icon-button";
  editButton.textContent = "✎";
  editButton.setAttribute("aria-label", `Edit "${task.text}"`);
  editButton.title = "Edit task";
  editButton.addEventListener("click", () => openEditDialog(task));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "icon-button delete";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Delete "${task.text}"`);
  deleteButton.title = "Delete task";
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  actions.append(editButton, deleteButton);
  item.append(checkbox, text, actions);
  return item;
}

function render() {
  taskList.replaceChildren();
  const visibleTasks = getVisibleTasks();

  visibleTasks.forEach((task) => taskList.append(makeTaskElement(task)));
  const isEmpty = visibleTasks.length === 0;
  emptyState.hidden = !isEmpty;

  if (isEmpty) {
    if (tasks.length === 0) {
      emptyTitle.textContent = "A fresh start!";
      emptyCopy.textContent = "Add your first task above and make it happen.";
    } else if (currentFilter === "pending") {
      emptyTitle.textContent = "All caught up!";
      emptyCopy.textContent = "You have no pending tasks. Nice work.";
    } else if (currentFilter === "completed") {
      emptyTitle.textContent = "Nothing completed yet";
      emptyCopy.textContent = "Completed tasks will show up here.";
    }
  }

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateStatistics();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) {
    showMessage("Please enter a task before adding it.");
    taskInput.focus();
    return;
  }

  addTask(text);
  taskInput.value = "";
  showMessage();
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  const completedCount = tasks.filter((task) => task.completed).length;
  if (completedCount === 0) return;

  const confirmed = window.confirm(`Clear ${completedCount} completed ${completedCount === 1 ? "task" : "tasks"}?`);
  if (!confirmed) return;

  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  render();
});

function openEditDialog(task) {
  editingTaskId = task.id;
  editInput.value = task.text;
  editDialog.showModal();
  editInput.focus();
  editInput.select();
}

function closeEditDialog() {
  editDialog.close();
  editingTaskId = null;
}

editForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = editInput.value.trim();

  if (!text) {
    editInput.setCustomValidity("Task description cannot be empty.");
    editInput.reportValidity();
    return;
  }

  editInput.setCustomValidity("");
  if (editingTaskId) updateTask(editingTaskId, { text });
  closeEditDialog();
});

editInput.addEventListener("input", () => editInput.setCustomValidity(""));
document.querySelector("#close-dialog").addEventListener("click", closeEditDialog);
document.querySelector("#cancel-edit").addEventListener("click", closeEditDialog);
editDialog.addEventListener("click", (event) => {
  if (event.target === editDialog) closeEditDialog();
});

const today = new Date();
document.querySelector("#today-label").textContent = today.toLocaleDateString(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric"
}).toUpperCase();

render();
