let ValorTotal = parseFloat(prompt("informe o valor total da compra"));
let numeroParcelas = parseFloat(prompt("informe o numero de parcelas"));
let juros = parseFloat(prompt("informe o percentual do juros"));

let jurosTotal = (ValorTotal /100) *juros;  
let valorFinal = ValorTotal + jurosTotal;
let valorParcela = valorFinal / numeroParcelas;

alert(`O valor total do juros será de R$ ${jurosTotal.toFixed(2)}`);
alert(`O valor final com juros será de R$ ${valorFinal.toFixed(2)}`);
alert(`O valor de cada parcela vai ser R$ ${valorParcela.toFixed(2)}`);