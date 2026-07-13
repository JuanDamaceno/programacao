let consumo = parseFloat(prompt("informe o consumo da agua em m3"));
let cobranca;

if(consumo <= 10) {
    cobranca= "R$30.00"
}else if (consumo <= 25){
    cobranca = "R$50.00"
}else {
    cobranca = "R$80.00"
}alert(`O consumo foi da agua foi ${consumo} e a cobrança será ${cobranca}`)