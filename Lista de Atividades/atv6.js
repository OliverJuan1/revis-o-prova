// 6) Crie um código que verifique se um número está entre 10 e 20 e é par.

let numero = Number(prompt("Digite um número:"));

if (numero >= 10 && numero <= 20 && numero % 2 === 0) {
  console.log("O número está entre 10 e 20 e é par.");
} else {
  console.log("O número NÃO está entre 10 e 20 ou NÃO é par.");
}