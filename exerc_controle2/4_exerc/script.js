let lado1 = parseFloat(prompt("Informe o tamanho do primeiro lado"));
let lado2 = parseFloat(prompt("Informe o tamanho do segundo lado"));
let lado3 = parseFloat(prompt("Informe o tamanho do terceiro lado"));
let resultado;
if (lado1 == lado2 && lado3 == lado2) {
          resultado = 'Equilátero'
}else if(lado1 != lado2 && lado2 != lado3) {
          resultado = "Escaleno"
}else {
          resultado = "Isósceles"
}
alert(`O triângulo é ${resultado}`)