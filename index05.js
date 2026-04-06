// ### Копирование объекта

// Создай функцию `deepClone(obj)`, которая:

// - Принимает на вход **объект**, содержащий вложенные объекты и массивы
// - Возвращает **глубокую копию** объекта, не связанную с оригиналом по ссылке

// Проверь, что изменения в копии **не влияют** на оригинал

// ```jsx
const original = {
  name: "Alice",
  settings: {
    theme: "dark",
    languages: ["en", "ru"],
  },
};

const copy = deepClone(original);

copy.settings.theme = "light";
copy.settings.languages.push("fr");

console.log(original.settings.theme); // "dark"
console.log(original.settings.languages); // ["en", "ru"]

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(deepClone);
  }

  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
}
// ```
