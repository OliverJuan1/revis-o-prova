// 7) Crie uma função async que aguarde 2 segundos e depois exiba "Carregou!".

// Função assíncrona que aguarda 2 segundos
async function carregar() {
  // Aguarda 2 segundos
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Exibe a mensagem após a espera
  console.log('Carregou!');
}

// Chamando a função
carregar();