//  ### 1. Каталог товаров

// Создай **массив объектов**, где каждый объект описывает товар в интернет-магазине:

// - `name` название товара
// - `price` цена
// - `category` категория

// Напиши функцию `getTotalPriceByCategory(category)`, которая:

// - Принимает **название категории**.
// - Возвращает **суммарную цену** всех товаров из этой категории.

// Используй методы массивов и объекты

const products = [
  { name: "Телефон", price: 500, category: "Электроника" },
  { name: "Ноутбук", price: 1000, category: "Электроника" },
  { name: "Книга", price: 20, category: "Книги" },
  { name: "Футболка", price: 30, category: "Одежда" },
];

function getTotalPriceByCategory(category) {
  return products
    .filter((product) => product.category === category)
    .reduce((total, product) => total + product.price, 0);
}

// Проверка функции
console.log(getTotalPriceByCategory("Электроника"));
console.log(getTotalPriceByCategory("Книги"));
console.log(getTotalPriceByCategory("Одежда"));
