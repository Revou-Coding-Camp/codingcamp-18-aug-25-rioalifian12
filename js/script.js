let listTodo = [];
let filteredTodo = [];

function validateForm() {
  const taskInput = document.getElementById("task-input");
  const dueDateInput = document.getElementById("due-date-input");

  if (taskInput.value === "" || dueDateInput.value === "") {
    alert("Please enter a task and due date.");
  } else {
    addTodo(taskInput.value, dueDateInput.value);
    taskInput.value = "";
    dueDateInput.value = "";
  }
}

function addTodo(task, dueDate) {
  listTodo.push({
    task: task,
    dueDate: dueDate,
    status: "Pending",
  });

  renderTodoList(listTodo);
}

function renderTodoList(data = listTodo) {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  if (data.length === 0) {
    taskList.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-gray-400 py-4">
          No task found
        </td>
      </tr>`;
    return;
  }

  for (let i = 0; i < data.length; i++) {
    taskList.innerHTML += `
      <tr class="border-b border-gray-700">
        <td class="px-4 py-2">${data[i].task}</td>
        <td class="px-4 py-2">${data[i].dueDate}</td>
        <td class="px-4 py-2">${data[i].status}</td>
        <td class="px-4 py-2 space-x-2">
          <button onclick="toggleStatus(${i})" 
            class="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs">
            ${data[i].status === "Pending" ? "Done" : "Undo"}
          </button>
          <button onclick="deleteTodo(${i})" 
            class="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs">
            Delete
          </button>
        </td>
      </tr>`;
  }
}

function toggleStatus(index) {
  listTodo[index].status =
    listTodo[index].status === "Pending" ? "Completed" : "Pending";
  renderTodoList(listTodo);
}

function deleteTodo(index) {
  listTodo.splice(index, 1);
  renderTodoList(listTodo);
}

function deleteAll() {
  listTodo = [];
  renderTodoList(listTodo);
}

function applyFilter() {
  const taskFilter = document.getElementById("filter-task").value.toLowerCase();
  const dateFilter = document.getElementById("filter-date").value;
  const statusFilter = document.getElementById("filter-status").value;

  filteredTodo = listTodo.filter((todo) => {
    const matchTask = todo.task.toLowerCase().includes(taskFilter);
    const matchDate = dateFilter ? todo.dueDate === dateFilter : true;
    const matchStatus = statusFilter ? todo.status === statusFilter : true;
    return matchTask && matchDate && matchStatus;
  });

  renderTodoList(filteredTodo);
}
