let valorBruto = parseFloat(prompt("informe o valor bruto das compra"));
let nivelFidelidade = (prompt("insira o nivel fidelidade do cliente (bronze, prata ou ouro)"));
let cupomValido = (prompt("Informe se o cupom e valido (s ou n)"));
let desconto;
let frete;

if(nivelFidelidade = "ouro" ){
desconto = valorBruto * 0.15
frete = "R$10.00"
if(valorBruto - valorBruto * 0.15 >= 150){
frete = "Frete Gratis"}

}
else if (nivelFidelidade = "prata") {
    desconto = valorBruto * 0.10 
    if(cupomValido == "n"){
        desconto = valorBruto * 0.05
    }
    
    else if(valorBruto > 250) {
        frete = "Frete Gratis"
    } 
    frete = "R$20.00"
}
else {
    if(cupomValido == "s") {
        desconto = valorBruto * 0.05
    } 
    desconto = "0"
    frete = "R$30.00"
}
alert (`frete = ${frete} \n
    desconto = R$${desconto}\n
    valor final = ${valorBruto - desconto} + ${frete}`)