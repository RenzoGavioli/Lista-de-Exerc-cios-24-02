const  readline = require('readline');  
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout  
});
rl.question('Digite a base do retangulo em cm: ', (resposta1) => {
    rl.question('Digite a altura do retangulo em cm: ', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);

        console.log('A area do retangulo é: ' + n1 * n2 + 'cm2');
        rl.close();
    });
});