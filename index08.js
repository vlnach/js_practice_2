// ### Сумма всех значений объекта

// Дан объект с числовыми значениями:

const salaries = {
  Alice: 500,
  Bob: 700,
  Charlie: 300,
};

// Напиши функцию `getTotalSalary(obj)`, которая вернёт сумму всех зарплат.

function getTotalSalary(obj) {
  return Object.values(obj).reduce((acc, salary) => acc + salary, 0);
}
