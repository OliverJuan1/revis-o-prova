// 4) Peça a idade do usuário. Se for maior ou igual a 18, mostre “Maior de idade”, caso contrário “Menor de idade” — faça com if e depois com operador ternário.

let idade = Number(prompt("Digite sua idade:"));

// com if
 if (idade >= 18) {
   console.log("Maior de idade");
 } else {
  console.log("Menor de idade");
 }
// com ternario
let resultado = idade >= 18 ? "Maior de idade" : "Menor de idade";
console.log("Resultado com ternário:", resultado);