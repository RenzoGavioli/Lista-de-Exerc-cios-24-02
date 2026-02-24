const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question('Digite a temperatura em Celsius: ', (resposta1) => {

    let n1 = Number(resposta1);

    console.log('A temperatura em Fahrenheit é: ' + (n1 * 9/5 + 32));
    rl.close();
});