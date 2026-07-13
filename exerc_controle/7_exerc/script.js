let valorInicial = parseInt(prompt("informe o valor inicial"));
let valorFinal = parseInt(prompt("informe o valor final"))
let valorKWh = parseFloat(prompt("informe o valor do consumo se for ate 150kWh"));
let consumoKwh = valorFinal - valorInicial;
let valor;

if(consumoKwh < 150){
  valor = valorKWh * consumoKwh
}else {
  valor = (valorKWh * consumoKwh)*1.20
} 
alert (`O valor sera de ${valor.toFixed(2)}`);