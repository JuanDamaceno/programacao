let salario = parseFloat(prompt("informe o salario dele"));
let reajuste;

if(salario < 1500) {
  reajuste = salario * 1.15;
} else if( salario >= 1500 && salario <= 3000) {
  reajuste = salario * 1.10
} else {
  reajuste = salario * 1.05
}
 
alert(`O salario reajustado sera de R$${reajuste.toFixed(2)}`)