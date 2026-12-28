"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
  importance: "importance",
};

const todos = [];

const errTodoNotFound = todoId => `Todo with ${todoId} not found`;

const getNewTodoId = todos =>
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
    [todoKeys.importance]: "A",
  };
  todos.push(newTodo);
  return newTodo;
};

const completeTodoById = (todos, todoId) => {
  const todo = todos.find(todo => todo[todoKeys.id] === todoId);
  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
  return todo;
};

const changeImportanceById = (todos, todoId) => {
  const todo = todos.find(todo => todo[todoKeys.id] === todoId);
  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todo[todoKeys.importance] = todo[todoKeys.importance] === "A" ? "B" : "A";
  return todo;
};

const deleteTodoById = (todos, todoId) => {
  const todoIndex = todos.findIndex(todo => todo[todoKeys.id] === todoId);
  if (todoIndex === -1) {
    console.error(errTodoNotFound(todoId));
    return todos;
  }
  todos.splice(todoIndex, 1);
  return todos;
};

// const deleteTodoById = (todos, todoId) => {
//   return todos.filter(todo => todo[todoKeys.id] !== todoId);
// };

const formElement = document.querySelector(".form");
const inputElement = document.querySelector(".input");
const todosElement = document.querySelector(".todos");

const createTodoElement = todo => {
  const todoElement = document.createElement("li");
  todoElement.classList.add("todo");
  todoElement.dataset.id = todo[todoKeys.id];
  todoElement.innerHTML = `<div class="todo-text">${todo[todoKeys.text]}</div>
        <div class="todo-actions">
           <button class="button-complete button">&#10004;</button>
           <button class="button-delete button">&#10006;</button>
           <button class="button-priority button">A</button>
        </div>`;
  return todoElement;
};

const handleCreateTodo = (todos, text) => {
  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);
  todosElement.prepend(todoElement);
  return todo;
};

formElement.addEventListener("submit", event => {
  event.preventDefault();

  //   это для того, чтобы невозможно было отправлять пробелы
  const text = inputElement.value.trim();
  if (!text) return;

  handleCreateTodo(todos, text);
  //   это для очистки формы
  inputElement.value = "";
});

todosElement.addEventListener("click", ({ target }) => {
  const todo = target.closest(".todo");
  if (!todo) return;

  const todoDatasetId = Number(todo.dataset.id);

  //   кнопка "Выполнено"
  if (target.matches(".button-complete")) {
    completeTodoById(todos, todoDatasetId);
    todo.classList.toggle("completed");
  }

  //   кнопка "Удалить"
  if (target.matches(".button-delete")) {
    deleteTodoById(todos, todoDatasetId);
    todo.remove();
  }

  //   кнопка "Приоритет"
  if (target.matches(".button-priority")) {
    changeImportanceById(todos, todoDatasetId);
    target.classList.toggle("secondary");
    target.textContent = target.textContent === "A" ? "B" : "A";
  }
});
