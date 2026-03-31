// ### Библиотека книг

// Создай структуру данных — **массив книг**, где каждая книга это 
// - `title`
// - `author`
// - `genres` массив жанров
// - `isRead` булево значение

// Реализуй следующие 
// 1. `getBooksByGenre(genre)` возвращает список книг, содержащих нужный жанр.
// 2. `markAsRead(title)` находит книгу по названию и ставит `isRead = true`.

const books = [
  {
    title: "1984",
    author: "Джордж Оруэлл",
    genres: ["Фантастика", "Драма"],
    isRead: false,
  },
  {
    title: "Война и мир",
    author: "Лев Толстой",
    genres: ["Исторический роман"],
    isRead: true,
  },
  {
    title: "Гарри Поттер и философский камень",
    author: "Джоан Роулинг",
    genres: ["Фэнтези", "Приключения"],
    isRead: false,
  },
];
];

function findUserById(users, id) {
  const user = users.find((user) => user.id === id);
  return user || null;
}

// Проверка функции
console.log(findUserById(users, 2));
console.log(findUserById(users, 4));
