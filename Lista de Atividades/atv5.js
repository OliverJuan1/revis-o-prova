// 5) Crie um programa que receba um número de 1 a 7 e retorne o dia da semana correspondente.

function diaDaSemana(numero) {
    switch (numero) {
      case 1:
        return "Domingo";
      case 2:
        return "Segunda-feira";
      case 3:
        return "Terça-feira";
      case 4:
        return "Quarta-feira";
      case 5:
        return "Quinta-feira";
      case 6:
        return "Sexta-feira";
      case 7:
        return "Sábado";
      default:
        return "Número inválido. Digite um número entre 1 e 7.";
    }
  }

  let numeroDoDia = 3;
  let dia = diaDaSemana(numeroDoDia);
  console.log("O dia " + numeroDoDia + " é: " + dia)

//   VISUALIZAR NO NODE