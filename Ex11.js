const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin, 
    output: process.stdout
});
rl.question('Digite o número correspondente ao consumo de KWh: ', (resposta) => {
    rl.question('Digite o valor do KWh: ', (resposta2) => {
    let n1 = Number(resposta);
    let n2 = Number(resposta2);
    console.log(' O valor a ser pago é: ' + n1 * n2);
    rl.close();
    })});