// ### Поиск в дереве категорий

// Создай структуру данных, представляющую **дерево категорий**:

// ```jsx
const categories = {
  name: "Electronics",
  subcategories: [
    {
      name: "Phones",
      subcategories: [
        { name: "Smartphones", subcategories: [] },
        { name: "Feature Phones", subcategories: [] },
      ],
    },
    {
      name: "Computers",
      subcategories: [
        { name: "Laptops", subcategories: [] },
        { name: "Desktops", subcategories: [] },
      ],
    },
  ],
};
// ```

// Напиши функцию `findCategory(name, tree)`, которая:

// - Принимает название категории и дерево
// - Ищет нужную категорию **рекурсивно**
// - Возвращает объект категории, если найден, иначе `null`

// Для решения следует применить рекурсию

function findCategory(name, tree) {
  if (tree.name === name) {
    return tree;
  }

  for (const subcategory of tree.subcategories) {
    const result = findCategory(name, subcategory);
    if (result) {
      return result;
    }
  }

  return null;
}

// Пример использования:
console.log(findCategory("Laptops", categories)); // { name: "Laptops", subcategories: [] }
console.log(findCategory("Tablets", categories)); // null
