let numero = parseFloat(prompt("insira um numero"));
let final;
if(numero > 0 ){
          final = "Numero positivo"
}else if(numero < 0 ){
           final = "Numero negativo"
}else {
           final = "O numero é 0"
}
alert(`${final}`)