
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guess = null;

while (guess !== secretNumber) {
  guess = parseInt(prompt("Введіть число від 1 до 100:"));
  attempts++;

  if (guess < secretNumber) {
    alert("Загадане число більше!");
  } else if (guess > secretNumber) {
    alert("Загадане число менше!");
  } else if (guess === secretNumber) {
    alert(`Вітаю! Ви вгадали число ${secretNumber} за ${attempts} спроб.`);
  } else {
    alert("Будь ласка, введіть коректне число.");
  }
}
