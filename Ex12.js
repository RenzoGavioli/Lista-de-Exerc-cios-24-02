const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin, 
    output: process.stdout
});
rl.question('Digite o valor do produto: ', (resposta) => {
    rl.question('Digite o valor do desconto: ', (resposta2) => {

    let n1 = Number(resposta);
    let n2 = Number(resposta2);
    let resultado = n2 * 100 / n1;

    console.log(' O valor do produto com desconto é: ' + (n1 - resultado));
    rl.close();
    })});