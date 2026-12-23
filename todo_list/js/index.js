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

const importanceStatus = todos =>
  todos[todoKeys.importance] ? "secondary" : "primary";

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
    [todoKeys.importance]: importanceStatus(todos),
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
  todo[todoKeys.importance] = !todo[todoKeys.importance];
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
