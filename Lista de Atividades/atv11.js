// 11) Crie um array de números e use map para criar um novo array com cada número ao quadrado.

let numeros = [1, 2, 3, 4, 5];

let quadrados = numeros.map(function(num) {
  return num * num;
});

console.log(quadrados);  // [1, 4, 9, 16, 25]
