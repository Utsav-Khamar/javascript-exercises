const add = function (num1, num2) {
  return num1 + num2;
};

const subtract = function (num1, num2) {
  return num1 - num2;
};

const sum = function (arr) {
  let total = 0;
  for (let Element of arr) {
    total = total + Element;
  }
  return total;
};

const multiply = function (arr) {
  let total = 1;
  for (let Element of arr) {
    total = total * Element;
  }
  return total;
};

const power = function (num, power) {
  let ans = 1;
  for (let i = 0; i < power; i++) {
    ans = ans * num;
  }
  return ans;
};

const factorial = function (num) {
  let ans = 1;
  for (let i = 1; i <= num; i++) {
    ans = ans * i;
  }
  return ans;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
