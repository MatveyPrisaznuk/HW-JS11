const bankAccount = {
  ownerName: "User",
  accountNumber: 2567,
  balance: 1500,
};

bankAccount.deposit = function (newBalance) {
  return bankAccount.balance + newBalance;
};

bankAccount.withdraw = function (newBalance) {
  return bankAccount.balance - newBalance;
};

const question = confirm("Ви бажаєте зняти/додати готівку?");
let sum = 0;

const fn = (request) => {
  if (question === true) {
    const nextQuestion = prompt(
      "Яку операцію ви бажаєте здійснити?(+ - додавання до рахунку, - - зняття готівки)"
    );
    const cashQuestion = +prompt("Скільки готівки ви бажаєте додати/зняти?");
    if (nextQuestion === "+") {
      sum += cashQuestion;
      return `Сумма до змін: ${
        bankAccount.balance
      }. Нова сумма: ${bankAccount.deposit(sum)}`;
    } else if (nextQuestion === "-" && bankAccount.balance >= cashQuestion) {
      sum += cashQuestion;
      return `Сумма до змін: ${
        bankAccount.balance
      }. Нова сумма: ${bankAccount.withdraw(sum)}`;
    } else {
      return "Помилка у виконанні";
    }
  } else {
    return "Операцію скасовано";
  }
};
console.log(fn(question));

console.log("-----------------------");

const temperature = +prompt("Введіть температуру за градусами Цельсія");
const weather = {
  temperature: temperature,
  humidity: 20,
  windSpeed: 5,

  checkTheTemperature(newTemperature) {
    if (newTemperature >= 0) {
      return "Температура вище або рівна 0 градусів Цельсія.True";
    } else {
      return "Температура нижче 0 градусів Цельсія. False";
    }
  },
};

console.log(weather.checkTheTemperature(temperature));

console.log("-----------------------");

const email = prompt("Введіть ваш email").trim();
const password = prompt("Введіть ваш пароль").trim();
const user = {
  name: "User",
  email: email,
  password: password,

  checkUser() {
    if (
      this.email.length >= 17 &&
      this.email.includes("@gmail.com") &&
      this.password.length >= 8
    ) {
      return `Пошта ${this.email} та пароль ${this.password} ведено коректно`;
    } else {
      return `Помилка у введенні, спробуйте знову`;
    }
  },
};

console.log(user.checkUser());

console.log("-----------------------");

const movie = {
  title: "На Західному фронті без змін",
  director: "Edward Berger",
  year: 2022,
  rating: 7.8,

  ratingFunction() {
    if (this.rating > 8) {
      return true;
    } else {
      return false;
    }
  },
};

console.log(movie.ratingFunction());
console.log(movie.rating);
