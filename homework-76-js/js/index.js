"use strict";

// {
//     id: 1,
//     text: "Todo",
//     is_completed: false,
// }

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
    [todoKeys.importance]: "primary",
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
  todo[todoKeys.importance] =
    todo[todoKeys.importance] === "primary" ? "secondary" : "primary";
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

// При помощи метода querySelector получаем элементы .form, .input и .todos
// Создаем функцию createTodoElement(text), которая будет создавать todo в виде разметки
// Создаем функцию handleCreateTodo(todos, text),
// которая будет вызывать createTodo и createTodoElement

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const todoList = document.querySelector(".todos");

const createTodoElement = text => {
  const todo = document.createElement(`li`);
  todo.className = `todo`;
  todo.innerHTML = `<div class="todo-text">${text}</div>
        <div class="todo-actions">
           <button class="button-complete button">&#10004;</button>
           <button class="button-delete button">&#10006;</button>
           <button class="button-priority button">A</button>
        </div>`;
  return todo;
};

const handleCreateTodo = (todos, text) => {
  const todo = createTodo(text);
  const todoElement = createTodoElement(todo.text);
  todos.append(todoElement);
  return todo;
};
