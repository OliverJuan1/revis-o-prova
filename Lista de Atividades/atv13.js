// 13) Crie uma função tradicional que receba dois números e retorne a soma, e depois faça o mesmo com uma arrow function.

// Função tradicional:
function somar(a, b) {
  return a + b;
}
console.log(somar(5, 3));  // 8


// Arrow function:
const somarArrow = (a, b) => a + b;
console.log(somarArrow(5, 3));  // 8