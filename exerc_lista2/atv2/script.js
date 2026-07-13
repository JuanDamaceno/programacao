let horasUtilizadas = parseFloat(prompt("informe as horas utilizadas"));
let valorHora = parseFloat(prompt("informe o valor por hora"));
let valorBruto = horasUtilizadas * valorHora;
let desconto;
let valorFinal

if (horasUtilizadas <= 100) {
          desconto = "sem desconto"
          valorFinal = valorBruto * 1
}else if (horasUtilizadas <= 250) {
          desconto = "desconto de 8%"
          valorFinal = valorBruto * 0.92
}else {
          desconto = "desconto de 15%"
          valorFinal = valorBruto * 0.85
}
alert(`O valor bruto sem desconto foi ${valorBruto.toFixed(2)} \n
O desconto foi de: ${desconto} \n
o valor final foi: ${valorFinal.toFixed(2)}`)