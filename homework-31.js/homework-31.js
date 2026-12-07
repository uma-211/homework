// Задача 1.
// Напишите функцию calculateFinalPrice, которая принимает базовую цену товара, процент скидки и налоговую ставку.
//  Функция должна вычислять скидку, затем прибавлять налог и возвращать итоговую цену.

// Пример работы:
// console.log(calculateFinalPrice(100, 10, 0.2)); // 108
// console.log(calculateFinalPrice(100, 10, 0)); // 90

function calculateFinalPrice(baseCost, discount, tax) {
  let discountCost = (baseCost / 100) * discount;
  let discountPrice = baseCost - discountCost;
  let taxPrice = discountPrice * tax;
  let finalPrice = taxPrice + discountPrice;
  return finalPrice;
}

console.log(calculateFinalPrice(100, 10, 0.2));
console.log(calculateFinalPrice(100, 10, 0));
console.log(calculateFinalPrice(100, 15, 0.3));
console.log(calculateFinalPrice(2435, 10, 0.1));

// Задача 2.
// Напишите функцию checkAccess, которая принимает имя пользователя и пароль.
// Если имя пользователя равно "admin" и пароль равен "123456",
//  функция должна возвращать строку "Доступ разрешен", иначе — "Доступ запрещен".

const checkAccess = (userName, password) => {
  if (userName === "admin" && password === 123456) {
    console.log("Доступ разрешен");
  } else {
    console.log("Доступ запрещен");
  }
};

checkAccess("admin", 123456);
checkAccess("user", 12345777);

// Задача 3.
// Напишите функцию getTimeOfDay, которая принимает текущее время (число от 0 до 23) и возвращает строку:
// "Ночь" (с 0 до 5 часов),
// "Утро" (с 6 до 11 часов),
// "День" (с 12 до 17 часов),
// "Вечер" (с 18 до 23 часов).
// Если введённое значение не попадает в этот диапазон, возвращайте `"Некорректное время"`.

const getTimeOfDay = dayTime => {
  switch (true) {
    case dayTime >= 0 && dayTime <= 5:
      console.log("Ночь");
      break;
    case dayTime >= 6 && dayTime <= 11:
      console.log("Утро");
      break;
    case dayTime >= 12 && dayTime <= 17:
      console.log("День");
      break;
    case dayTime >= 18 && dayTime <= 23:
      console.log("Вечер");
      break;

    default:
      console.log("Некорректное время");
  }
};

getTimeOfDay(10);
getTimeOfDay(120);

// Задача 4.
// Напишите функцию findFirstEven, которая принимает два числа start и end и находит первое чётное число в указанном диапазоне.
// Если чётного числа в этом диапазоне нет, функция должна вернуть "Чётных чисел нет".

// Пример работы:
// console.log(findFirstEven(1, 10)); // 2
// console.log(findFirstEven(9, 9)); // "Чётных чисел нет"

const findFirstEven = (start, end) => {
  for (let i = start; i <= end; i++) {
    if (i % 2 === 0) {
      return i;
    }
  }
  return "Четных чисел нет";
};

console.log(findFirstEven(1, 10));
console.log(findFirstEven(9, 9));
console.log(findFirstEven(113, 115));
