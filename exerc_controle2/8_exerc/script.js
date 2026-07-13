let saldo = parseFloat(prompt("Informe o saldo"));
let credito;
if (saldo <= 500) {
    credito = "zero "
}
else if (saldo > 500 && saldo <= 1000){
 credito = saldo *0.30
}
else{
    credito = saldo * 0.50
} alert (`O credito é ${credito}`)
