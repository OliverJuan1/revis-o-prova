// 8) Crie um array de frutas e use métodos para: adicionar uma fruta no final, remover a primeira, verificar se existe “maçã” e exibir o array final.

let frutas = ['banana', 'laranja', 'pera', 'uva'];

// Adicionando uma fruta no final
frutas.push('abacaxi');

// Removendo a primeira fruta
frutas.shift();

// Verificando se "maçã" existe no array
let existeMaca = frutas.includes('maçã');

// Exibindo o array final e o resultado da verificação
console.log(frutas);          // ['laranja', 'maçã', 'uva', 'abacaxi']
console.log(existeMaca);      // true
