// 1. SELECT HTML ELEMENTS

const form = document.querySelector("#task_form");
const taskInput = document.querySelector("#task_input");
const message = document.querySelector("#message");
const taskList = document.querySelector("#task_list");
const emptyMessage = document.querySelector("#empty_message");
const taskCount = document.querySelector("#task_count");

const clearCompleted = document.querySelector("#clear_completed");
const filterButtons = document.querySelectorAll(".filter_btn");

// 2. APPLICATION STATE

const STORAGE_KEY = "Todo_list_App";

let tasks = loadTasks();
let currentFilter = "all";

// 3. LOAD TASKS FROM LOCAL STORAGE

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [];
  }

  try {
    const parsedTasks = JSON.parse(savedTasks);

    if (Array.isArray(parsedTasks)) {
      return parsedTasks;
    }

    return [];
  } catch {
    return [];
  }
}

// 4. SAVE TASKS TO LOCAL STORAGE

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// 5. ADD A TASK

function addTask(text) {
  const newTask = {
    id: crypto.randomUUID(),
    text: text,
    completed: false,
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();
}

// 6. COMPLETE OR UNCOMPLETE A TASK

function toggleTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return;
  }

  task.completed = !task.completed;

  saveTasks();
  renderTasks();
}

// 7. EDIT A TASK

function editTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return;
  }

  const newText = prompt("Edit your task", task.text);

  if (newText === null) {
    return;
  }

  const trimmedText = newText.trim();

  if (trimmedText === "") {
    message.textContent = "Task cannot be empty.";
    return;
  }

  task.text = trimmedText;

  message.textContent = "Task updated successfully.";

  saveTasks();
  renderTasks();
}

// 8. DELETE A TASK

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);

  saveTasks();
  renderTasks();
}

// 9. GET FILTERED TASKS

function getFilteredTasks() {
  if (currentFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

// 10. RENDER TASKS

function renderTasks() {
  // Clear previous tasks
  taskList.textContent = "";

  // Get tasks based on current filter
  const filteredTasks = getFilteredTasks();

  // Create HTML for each task
  filteredTasks.forEach((task) => {
    // Create list item
    const li = document.createElement("li");
    li.className = "task_item";

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", task.text);

    checkbox.addEventListener("change", () => {
      toggleTask(task.id);
    });

    // Create task text
    const taskText = document.createElement("span");
    taskText.className = "task_text";
    taskText.textContent = task.text;

    // Style completed tasks
    if (task.completed) {
      taskText.classList.add("completed");
    }

    // Create action buttons container
    const actions = document.createElement("div");
    actions.className = "task_actions";

    // Create edit button
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.className = "action_btn edit-btn";

    editButton.addEventListener("click", () => {
      editTask(task.id);
    });

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "action_btn delete-btn";

    deleteButton.addEventListener("click", () => {
      deleteTask(task.id);
    });

    // Put buttons inside actions container
    actions.append(editButton, deleteButton);

    // Put elements inside list item
    li.append(checkbox, taskText, actions);

    // Display task
    taskList.append(li);
  });

  // Show or hide empty message
  emptyMessage.hidden = filteredTasks.length !== 0;

  // Update remaining task count
  const remainingTasks = tasks.filter((task) => !task.completed).length;

  taskCount.textContent = `${remainingTasks} ${remainingTasks === 1 ? "task" : "tasks"} remaining`;

  // Disable clear button when no completed tasks exist
  clearCompleted.disabled = !tasks.some((task) => task.completed);
}

// 11. HANDLE FORM SUBMISSION

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (text === "") {
    message.textContent = "Please enter a task.";
    return;
  }

  addTask(text);

  taskInput.value = "";

  message.textContent = "Task added successfully.";

  taskInput.focus();
});

// 12. HANDLE FILTER BUTTONS

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    // Remove active class from all buttons
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    // Activate clicked button
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Display filtered tasks
    renderTasks();
  });
});

// 13. CLEAR COMPLETED TASKS

clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);

  saveTasks();
  renderTasks();

  message.textContent = "Completed tasks cleared.";
});

// 14. INITIAL RENDER

renderTasks();
