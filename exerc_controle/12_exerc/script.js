let preco = parseFloat(prompt("insira o preco do produto"));
let origem = parseInt (prompt("Insira a origem do produto (1 ate o 5)"));
let procedencia;

if (origem == 1) {
   procedencia = "sul"
} else if(origem == 2){
   procedencia = "sudeste"
}else if(origem == 3){
   procedencia = "centro-oeste"
}else if(origem == 4){
  procedencia = "norte"
}else if(origem == 5){
   procedencia ="nordeste"
} else {
  procedencia = "codigo invalido"
} alert(`O preço será: R$${preco}`)
    alert(`procedencia: ${procedencia}`)