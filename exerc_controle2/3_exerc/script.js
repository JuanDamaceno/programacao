let numero1 = parseFloat(prompt("informe o primeiro numero"))
let numero2 = parseFloat(prompt("informe o segundo numero"))
let sinal = prompt("informe o sinal (+,-, x, /(divisao)");
let resultado ;

if (sinal == "+") {
          resultado = numero1 + numero2
}else if (sinal == "-") {
          resultado = numero1 - numero2
}else if (sinal == "x") {
          resultado = numero1 * numero2
}else if (sinal == "/") {
          resultado = numero1 / numero2
}else {
          resultado = "informe um numero valido"
}
prompt(`${resultado}`)