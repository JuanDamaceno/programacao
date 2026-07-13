let salario = parseFloat(prompt("Insira o salario do infeliz"));
let imposto;

if (salario <= 2500) {
    imposto = "isento"
}else if (salario > 2500 && salario <= 5000) {
    imposto = salario * 0.15;
} else {
    imposto = salario * 0.27
} alert(`O salario dele é ${salario.toFixed(2)} e o imposto a será ${imposto}`);