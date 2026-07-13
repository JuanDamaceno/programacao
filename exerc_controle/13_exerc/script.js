let codigo = parseFloat(prompt("insira o codigo do produto (1 a 4)"));
let quantidade = parseFloat(prompt("Insira a quantidade de produtos comprados"));
let preco;
let valor;
let descricaoOrigem;
if(codigo == 1){
   preco = 125.48;
   descricaoOrigem = "informática para Concursos";
} else if(codigo == 2) {
   preco = 108.36;
   descricaoOrigem = "Java como Programar";
}
else if(codigo == 3) {
   preco = 99.99;
   descricaoOrigem = "Lógica de Programação";
}
else if(codigo == 4) {
   preco = 215.67;
   descricaoOrigem = "Fundamentos de Programação";
} 
else{
   preco = 0
   descricaoOrigem = "código inválido"
} 
valor = preco * quantidade;
alert(`Produto comprado: ${descricaoOrigem}`);
 alert(`O valor gasto foi: ${valor.toFixed(2)}`);