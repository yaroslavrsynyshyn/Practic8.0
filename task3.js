let number = 5674;

function sumOfDigits(num) {
  let sum = 0;
  let str = num.toString();

  for (let i = 0; i < str.length; i++) {
    sum += parseInt(str[i]);
  }

  return sum;
}

console.log(`Сума цифр числа ${number} = ${sumOfDigits(number)}`);
