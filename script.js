const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


window.onload = function() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTask(task.text, task.completed));
};

addBtn.addEventListener("click", function() {
  if (taskInput.value.trim() !== "") {
    addTask(taskInput.value, false);
    saveTask(taskInput.value, false);
    taskInput.value = "";
  }
});

function addTask(text, completed) {
  const li = document.createElement("li");
  li.textContent = text;

  if (completed) {
    li.classList.add("completed");
  }

  li.addEventListener("click", function() {
    li.classList.toggle("completed");
    updateStorage();
  });

  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = "❌";
  deleteBtn.style.cursor = "pointer";

  deleteBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    li.remove();
    updateStorage();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function saveTask(text, completed) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text, completed });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStorage() {
  const tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
