let nota1 = parseFloat(prompt("Informe a primeira nota"));
let nota2 = parseFloat(prompt("informe a segunda nota"));
let media = (nota1 + nota2) /2
let situacao;

if(media < 5) {
    situacao = "reprovado"
}else if(media <= 6.9){
    situacao = "em recuperação"
}else {
    situacao = "aprovado"
}alert(`A media final será ${media.toFixed(2)} \n
E ele está ${situacao}`);