// ### Что будет в консоли #4

// Дан массив товаров. У каждого товара есть поля: `name` и `category`

const products = [
  { name: "Phone", category: "Electronics" },
  { name: "TV", category: "Electronics" },
  { name: "Jeans", category: "Clothing" },
  { name: "T-shirt", category: "Clothing" },
  { name: "Blender", category: "Home" },
];

// Напиши функцию `countByCategory(products)`, которая возвращает объект вида:

function countByCategory(products) {
  return products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});
}

// {
//   Electronics: 2,
//   Clothing: 2,
//   Home: 1
// }
