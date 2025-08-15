// 15) Crie uma função anônima atribuída a uma variável que receba um número e retorne se ele é par ou ímpar.

const verificaParOuImpar = function(x) {
  if (x % 2 === 0) {
    return 'Par';
  } else {
    return 'Ímpar';
  }
};

console.log(verificaParOuImpar(4));  // 'Par'
console.log(verificaParOuImpar(7));  // 'Ímpar'