document.addEventListener("DOMContentLoaded", function () {
  const todoInput = document.getElementById("todoInput");
  const addTodobtn = document.getElementById("addTodobtn");
  const todoList = document.getElementById("todoList");

  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
      const listItem = document.createElement("li");

      //   console.log(todos.task);
      listItem.className =
        "list-group-item d-flex justify-content-between align-items-center";

      const textSpan = document.createElement("span");
      textSpan.textContent = todo.task;

      if (todo.completed) {
        textSpan.classList.add("completed");
      }

      const btnDiv = document.createElement("div");
      btnDiv.className = "d-flex gap-3";

      const completetodo = document.createElement("button");
      completetodo.className = "btn btn-primary btn-sm";
      completetodo.innerText = "Completed";
      completetodo.addEventListener("click", () => {
        todoCompleted(index);
      });

      const deleteTodo = document.createElement("button");
      deleteTodo.className = "btn btn-danger btn-sm";
      deleteTodo.innerText = "Delete";
      deleteTodo.addEventListener("click", () => {
        todoDeleted(index);
      });

      btnDiv.appendChild(completetodo);
      btnDiv.appendChild(deleteTodo);

      listItem.appendChild(textSpan);
      listItem.appendChild(btnDiv);

      todoList.appendChild(listItem);
    });
  }

  function todoDeleted(index) {
    todos.splice(index, 1);
    saveTodo();
    renderTodos();
  }

  function todoCompleted(index) {
    todos[index].completed = !todos[index].completed;
    saveTodo();
    renderTodos();
  }

  function addTodos() {
    const taskInput = todoInput.value.trim();

    if (taskInput === "") return;

    todos.push({ task: taskInput, completed: false });
    todoInput.value = "";
    saveTodo();
    renderTodos();
    // console.log(todos);
  }

  todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTodos();
  });

  function saveTodo() {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  addTodobtn.addEventListener("click", addTodos);

  renderTodos();
});
