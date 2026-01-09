import entradaDados from "readline-sync";

let numeros = [];
let contador = 0;

let n1 = entradaDados.questionInt("\nPrimeiro numero: ");
numeros.push(n1);
contador++;

let n2 = entradaDados.questionInt("Segundo numero: ");
numeros.push(n2);
contador++;

let n3 = entradaDados.questionInt("Terceiro numero: ");
numeros.push(n3);
contador++;

let soma = n1 + n2 + n3;

console.log("\n", soma);
console.log(numeros);
console.log("Quantidade de números digitados: ", contador);
