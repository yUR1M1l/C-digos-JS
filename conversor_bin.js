
const readline = require('readline-sync')

let num = readline.question('Insira um numero: ')
console.log("1- Decimal para binário")
console.log("2- Decimal para octal")
console.log("3- Decimal para hexadecimal")
let op = readline.question('Qual base voce quer converter? ')
if(op == "1"){
    let resposta = [];
    let n = parseInt(num);

    while (n > 0){
        resposta.unshift(n%2)
        n = Math.floor(n/2)
    }
    
    console.log(resposta)
} else if(op == "2"){
    let resposta = [];
    let n = parseInt(num);

    while (n>0){
        resposta.unshift(n%8)
        n = Math.floor(n/8)
    }
    console.log(resposta)
} else if(op == "3"){
    let resposta = [];
    let n = parseInt(num);

    while (n>0){

       let resto = n%16
       if(resto == 10){
           resposta.unshift('A');
        } else if(resto == 11){
            resposta.unshift('B');
        }else if(resto == 12){
            resposta.unshift('C');
        }else if(resto == 13){
            resposta.unshift('D');
        }else if(resto == 14){
            resposta.unshift('E');
        } else if(resto == 15){
            resposta.unshift('F');
        } else {
            resposta.unshift(resto);
        }
        n = Math.floor(n/16)
    }
    console.log(resposta)

}