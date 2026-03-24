function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function domLoaded() {
  if (domLoaded.initialized) {
    return;
  }

  const addButton = document.getElementById("add-btn");
  const taskInput = document.getElementById("task-input");
  const doneButtons = document.querySelectorAll(".done-btn");

  addButton.addEventListener("click", addBtnClick);
  taskInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
      addBtnClick();
    }
  });

  doneButtons.forEach(function(button) {
    button.addEventListener("click", removeTask);
  });

  domLoaded.initialized = true;
}

function addBtnClick() {
  const taskInput = document.getElementById("task-input");
  const newTask = taskInput.value.trim();

  if (newTask !== "") {
    addTask(newTask);
    taskInput.value = "";
  }

  taskInput.focus();
}

function addTask(taskText) {
  const newTaskItem = document.createElement("li");
  newTaskItem.innerHTML =
    '<span class="task-text">' + escapeHtml(taskText) + '</span><button class="done-btn" type="button">&#10006;</button>';

  const taskList = document.querySelector("#task-list");
  taskList.appendChild(newTaskItem);

  const doneButtons = document.querySelectorAll(".done-btn");
  doneButtons[doneButtons.length - 1].addEventListener("click", removeTask);
}

function removeTask(event) {
  const taskItem = event.target.parentNode;
  const taskList = taskItem.parentNode;
  taskList.removeChild(taskItem);
}

document.addEventListener("DOMContentLoaded", domLoaded);
