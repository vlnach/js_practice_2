// ### Список пользователей

// Создай функцию `findUserById(users, id)`, которая:

// - Принимает **массив объектов-пользователей**.
// - Каждый пользователь содержит `id`, `name`, `email`.
// - Возвращает пользователя с нужным `id`.

// Проверь, что если пользователя с таким id нет функция возвращает `null`.

const users = [
  { id: 1, name: "Иван", email: "ivan@example.com" },
  { id: 2, name: "Мария", email: "maria@example.com" },
  { id: 3, name: "Петр", email: "petr@example.com" },
];

function findUserById(users, id) {
  const user = users.find((user) => user.id === id);
  return user || null;
}

// Проверка функции
console.log(findUserById(users, 2));
console.log(findUserById(users, 4));
