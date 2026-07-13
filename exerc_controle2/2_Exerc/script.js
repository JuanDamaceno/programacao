let nota1 = parseFloat(prompt("insira a nota 1"));
let nota2 = parseFloat(prompt("insira a nota 2"));
let media = (nota1 + nota2) /2;
let final;
if(media  >= 7){
          final = "aprovado"
}else{
          final = "desaprovado"
} alert(`A pessoa foi ${final}`)