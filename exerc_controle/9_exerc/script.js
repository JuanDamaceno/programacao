let dinDin = parseFloat(prompt("informe o dinheiro em caixa: "));
let quantidade = parseFloat(prompt("informe a quantidade do produto: "));
let preco = parseFloat(prompt("informe o preco do produto: "));

let valor = quantidade * preco
let valorFinal;

if((dinDin *0.80) < valor) {
  valorFinal = (valor *1.10) / 3
  alert(`O valor ultrapassou os 80% e cada parcela custará R$${valorFinal.toFixed(2)}`)
} else if ((dinDin * 0.8)> valor){
  valorFinal = valor *0.95
  alert(`O valor não ultrapassou os 80% do caixa, e custará R$${valorFinal.toFixed(2)} á vista`)
}else {
  alert("Algo não foi definido")
}