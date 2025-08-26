
interface Task {
  id: number;
  name: string;
  dueDate: string;
  completed: boolean;
}

// DOM elements
const taskNameInput = document.getElementById("taskName") as HTMLInputElement;
const taskDateInput = document.getElementById("taskDate") as HTMLInputElement;
const addTaskBtn = document.getElementById("addTaskBtn") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;

let tasks: Task[] = loadTasks();


function loadTasks(): Task[] {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
}


function saveTasks(): void {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTasks(): void {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");

    const span = document.createElement("span");
    span.textContent = `${task.name} (Due: ${task.dueDate})`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id,li));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}


function addTask(): void {
  const name = taskNameInput.value.trim();
  const dueDate = taskDateInput.value;

  if (!name || !dueDate) {
    alert("Please enter both task name and due date.");
    return;
  }

  const newTask: Task = {
    id: Date.now(),
    name,
    dueDate,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskNameInput.value = "";
  taskDateInput.value = "";
}


function toggleTask(id: number): void {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}


function deleteTask(id: number,li): void {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}


addTaskBtn.addEventListener("click", addTask);


renderTasks();
