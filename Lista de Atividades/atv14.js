// 14) Crie uma função que receba outra função como parâmetro e a execute.

function executar(funcao) {
  funcao();
}

function saudacao() {
  console.log("Buenos Días, Hermanos!");
}

executar(saudacao);  // "Buenos Días, Hermanos!"