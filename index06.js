// ### Преобразовать массив в объект

// Дан массив `array`, нужно на его основе создать новый объект, у которого ключами будут строки из поля `name`, а значениями из поля `value`

const array = [
  { name: "width", value: 123 },
  { name: "height", value: 222 },
];

const result = array.reduce((acc, item) => {
  acc[item.name] = item.value;
  return acc;
}, {});

console.log(result); // {width: 123, height: 222}
// {width: 123, height: 222} - должно получиться из массива выше
