const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Digite um número: ', (resposta1) => {
  rl.question('Digite outro número: ', (resposta2) => {

    console.log('A soma dos números é: ' + resposta1 + resposta2 );
    console.log('A subtração dos números é:' + (resposta1 - resposta2));
    console.log('A multiplicação dos números é:' + resposta1 * resposta2);
    console.log('A divisão dos números é:' + resposta1 / resposta2);
    rl.close();
  });
});