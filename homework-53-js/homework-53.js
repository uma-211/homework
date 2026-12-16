// Задание 1.
// Дан массив пользователей:
const users = [
  {
    name: "Alex",
    age: 24,
    isAdmin: false,
  },
  {
    name: "Bob",
    age: 13,
    isAdmin: false,
  },
  {
    name: "John",
    age: 31,
    isAdmin: true,
  },
  {
    name: "Jane",
    age: 20,
    isAdmin: false,
  },
];
// Добавьте в конец массива двух пользователей:
// { name: 'Ann', age: 19, isAdmin: false },
// { name: 'Jack', age: 43, isAdmin: true }

users.push(
  { name: "Ann", age: 19, isAdmin: false },
  { name: "Jack", age: 43, isAdmin: true },
);

console.log(users);

// Задание 2.
// Используя массив пользователей users из предыдущего задания,
// напишите функцию getUserAverageAge(users),
// которая возвращает средний возраст пользователей.

const getUserAverageAge = users => {
  let totalAge = 0;
  users.forEach(user => {
    totalAge += user.age;
  });
  return totalAge / users.length;
};

console.log(getUserAverageAge(users));

// Задание 3.
// Используя массив пользователей users из предыдущего задания,
// напишите функцию getAllAdmins(users), которая возвращает массив всех администраторов.

const getAllAdmins = users => {
  const admins = [];
  users.forEach(user => {
    if (user.isAdmin === true) {
      admins.push(user);
    }
  });
  return admins;
};

console.log(getAllAdmins(users));

// Задание 4.
// Напишите функцию first(arr, n),
//  которая возвращает первые n элементов массива.
// Если n == 0, возвращается пустой массив [], если n == undefined,
// то возвращается массив с первым элементом.

const first = (arr, n) => {
  if (n == 0) return [];
  if (n == undefined) return [arr[0]];

  const bufer = [];
  for (let i = 0; i < n; i++) {
    bufer.push(arr[i]);
  }
  return bufer;
};

console.log(first([1, 3, 45, 5, 7, 8, 9], 3));
