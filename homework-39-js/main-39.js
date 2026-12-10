// Задача 1.
// Создайте объект person с несколькими свойствами, содержащими информацию о вас.
// Затем выведите значения этих свойств в консоль.

const person = {
  name: "Max",
  secondName: "Umets",
  sex: "Male",
  age: 19,
  hobbies: {
    sport: "wrestling",
    art: "guitar",
  },
};

console.log(person);

// Задача 2.
// Создайте функцию isEmpty, которая проверяет является ли переданный объект пустым.
// Если объект пуст - верните true, в противном случае false.

const isEmpty = object => {
  for (const key in object) {
    return "false";
  }
  return "true";
};

console.log(isEmpty({}));
console.log(isEmpty({ name: "alex" }));

// Задача 3.
// Создайте объект task с несколькими свойствами: title, description, isCompleted.
// Напишите функцию cloneAndModify(object, modifications), которая с помощью оператора
// spread создает копию объекта и применяет изменения из объекта modifications.
// Затем с помощью цикла for in выведите все свойства полученного объекта.

const task = {
  title: "programming",
  description: "do 3 hours code per day",
  isCompleted: "false",
};

const cloneAndModify = (object, modifications) => {
  return {
    ...object,
    ...modifications,
  };
};

const modifiedTask = cloneAndModify(task, { isCompleted: true });

for (const key in modifiedTask) {
  console.log(key, ":", modifiedTask[key]);
}

// Задача 4.
// Создайте функцию callAllMethods, которая принимает объект и вызывает все его методы.

// Пример использования:
// const myObject = {
//     method1() {
//         console.log('Метод 1 вызван');
//     },
//     method2() {
//         console.log('Метод 2 вызван');
//     },
//     property: 'Это не метод'
// };
// callAllMethods(myObject);

const callAllMethods = object => {
  for (const key in object) {
    if (typeof object[key] === "function") {
      object[key]();
    }
  }
};
