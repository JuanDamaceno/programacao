let peso = parseFloat(prompt("informe o peso"));
let frete;

if(peso <= 5) {
    frete = "R$20.00"
}else if (peso <= 20){
    frete = "R$50.00"
}else {
    frete = "R$100.00"
}alert(`O peso do produto é ${peso} e o frete será ${frete}`)