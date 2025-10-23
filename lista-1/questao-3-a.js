function calcular(num1, num2, operacao) {
  switch (operacao) {
    case '+':
      return num1 + num2
    case '-':
      return num1 - num2
    case '*':
      return num1 * num2
  }
}

console.log(calcular(10, 5, '+')) 
console.log(calcular(10, 5, '-'))
console.log(calcular(10, 5, '*'))
