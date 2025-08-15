// 16) Crie um objeto com nome e idade, converta para JSON e exiba no console. Depois, converta de volta para objeto.

// Criando o objeto
let pessoa = {
  nome: 'Oliver',
  idade: 16
};

// Convertendo o objeto para JSON
let pessoaJSON = JSON.stringify(pessoa);
console.log(pessoaJSON);  // {"nome":"Oliver","idade":16}

// Convertendo o JSON de volta para objeto
let pessoaDeVolta = JSON.parse(pessoaJSON);
console.log(pessoaDeVolta);  // { nome: 'Oliver', idade: 16 }