let media = parseFloat(prompt("informe a media do aluno"));
let renda = parseFloat(prompt("informe a renda do aluno"));
let bolsa;

if(media >= 9 && renda <= 2000) {
bolsa = "100%"
}else if (media >= 8 && renda <=3500) {
    bolsa = "50%"
}else if(media >= 7 && renda <= 5000) {
    bolsa = "25%"
}else {
    bolsa = "zero"
}
alert(`O aluno obteve ${bolsa} de bolsa`)