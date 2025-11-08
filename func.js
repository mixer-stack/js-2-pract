function min(a, b) {
    return a < b ? a : b;
  }
function step(chisl, step) {
    return Math.pow(chisl, step);
  }
  function calculate(a, b, operator) {
    switch (operator) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b !== 0 ? a / b : 'Error';
    }
  }
  function isprost(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  }
  function printtable(number) {
    console.log(`tablitsya mnogennya ${number}:`);
    for (let i = 1; i <= 10; i++) {
      console.log(`${number} * ${i} = ${number * i}`);
    }
  }
//1
console.log(min(5, 3));  
//2
console.log(step(2, 3)); 

//3
console.log(calculate(5,8,'*'))

//4
console.log(isprost(7))

//5
for (let i = 2; i <= 9; i++) {
    printtable(i);
  }