let gbContratado = parseFloat(prompt("informe a quantidade de GB contratados"));
let gbTotal = parseFloat(prompt("informe a quantidade de GB utilizada"));
let uso ;
if(gbTotal <= gbContratado *0.5) {
uso = "Uso normal"
}else if(gbTotal <= gbContratado *0.8) {
uso = "Atenção: armazenamento se aproxima do limite"
}else {
uso= "Espaço crítico considere ampliar o plano"
}
alert(`${uso}`)