let dinheiroBanco = parseFloat(prompt("Quantos dolares você tem no banco?"));
let dolar = parseFloat(prompt(" quanto esta a cotação do dolar hoje"));
let valorReal = dinheiroBanco * dolar 
alert(`voce tem R$ ${(valorReal).toFixed(2)} reais em seu banco`);