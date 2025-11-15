const inputMenu = document.querySelector(".free-space");
const addBtn = document.querySelector(".addBtn");
const toDoList = document.querySelector(".toDoList");
let index = 1;

addBtn.addEventListener("click", () => {
  const newElem = inputMenu.value;
  createTask(newElem);
});

async function loadTask() {
  try {
    const response = await fetch("http://localhost:3000/tasks");
    const tasks = await response.json();

    if (tasks.length > 0) {
      const maxId = Math.max(...tasks.map((t) => Number(t.id) || 0));
      index = maxId + 1;
    }

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.textContent = task.title;
      toDoList.appendChild(li);
    });
  } catch (error) {
    console.log(error);
  }
}

loadTask();
async function updateTask(id) {
  try {
    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: true }),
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
      body: JSON.stringify({ title: newTitle, completed: false }),
    });
    const updatedTask = await response.json();
    return updatedTask;
  } catch (error) {
    console.log(error);
  }
}

async function deleteTask(id) {
  try {
    const response = await fetch(`http://localhost:3000/tasks/${id}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.log(error);
  }
}

async function createTask(title) {
  const task = {
    id: index++,
    title: title,
    completed: false,
  };

  try {
    const response = await fetch("http://localhost:3000/tasks", {
      method: "POST",
      body: JSON.stringify(task),
    });
    const newTask = await response.json();
    return newTask;
  } catch (error) {
    console.log(error);
  }
}
