const inputMenu = document.querySelector(".free-space");
const addBtn = document.querySelector(".addBtn");
const toDoList = document.querySelector(".toDoList");

addBtn.addEventListener("click", () => {
  if (!inputMenu.value) {
    return;
  }
  const newElem = inputMenu.value;
  createTask(newElem);
  loadTask();
});
async function loadTask() {
  try {
    const response = await fetch("http://localhost:3000/tasks");
    const tasks = await response.json();

    tasks.forEach((task) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      const deleteBtn = document.createElement("button");
      const editBtn = document.createElement("button");
      const input = document.createElement("input");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;

      span.textContent = task.title;
      input.value = task.title;
      input.style.display = "none";

      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => deleteTask(task.id, li));

      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        span.style.display = "none";
        input.style.display = "inline";
        input.focus();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const newTitle = input.value;
          span.textContent = newTitle;
          span.style.display = "inline";
          input.style.display = "none";
          changeTask(task.id, newTitle);
        }
      });

      checkbox.addEventListener("change", () => {
        updateTask(task.id, checkbox.checked);
      });

      li.appendChild(span);
      li.appendChild(input);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
      li.appendChild(checkbox);
      toDoList.appendChild(li);
    });
  } catch (error) {
    console.log(error);
  }
}

loadTask();
async function updateTask(id, isCompleted) {
  try {
    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: isCompleted }),
    });
    const updatedTask = await response.json();
    return updatedTask;
  } catch (error) {
    console.log(error);
  }
}
async function changeTask(id, newTitle) {
  try {
    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, completed: false }),
    });
    const updatedTask = await response.json();
    return updatedTask;
  } catch (error) {
    console.log(error);
  }
}

async function deleteTask(id, liElement) {
  try {
    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      liElement.remove();
    } else {
      console.error("Error");
    }
  } catch (error) {
    console.log(error);
  }
}

async function createTask(title) {
  const task = {
    title: title,
    completed: false,
  };
  try {
    const response = await fetch("http://localhost:3000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    });
    const newTask = await response.json();
    return newTask;
  } catch (error) {
    console.log(error);
  }
}
