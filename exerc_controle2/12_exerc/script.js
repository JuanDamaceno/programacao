let lado1 = parseFloat(prompt("informe o primeiro lado do triângulo"));
let lado2 = parseFloat(prompt("informe o segundo lado do triângulo"));
let lado3 = parseFloat(prompt("informe o terceiro lado do triângulo"));
let resultado;

if(lado1 + lado2 > lado3 && lado2 + lado3 > lado1 && lado3 + lado1 > lado2) {
resultado = "é um triângulo"
}else {
    resultado = "Não é um triângulo"
}alert(`Ele ${resultado}`)