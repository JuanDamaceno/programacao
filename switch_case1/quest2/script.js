let numero1 = parseFloat(prompt("informe o numero 1"));
let numero2 = parseFloat(prompt("informe o numero 2"));
let operacao = prompt ("informe qual a operação da conta (+, -, *, /)");

switch(operacao) {
          case("+"):
          alert(`resultado da soma: ${numero1 + numero2}`)
          break;
          case("-"):
          alert(`resultado da subtração: ${numero1 - numero2}`)
          break;
          case("/"):
          alert(`resultado da divisão: ${numero1 / numero2}`)
          break;
          case("*"):
          alert(`resultado da multiplicação: ${numero1 * numero2}`)
          break;
          default:
           alert("Informe uma operação valida!")
}