let opcao = parseInt(prompt("insira a opção da figura geometrica (1 = quadrado, 2 = retângulo, 3 = circulo"));

switch(opcao) {
  case 1:
    let lado = parseFloat(prompt("insira o lado do seu quadradp"));
    alert(`A área do seu quadrado é: ${lado * lado}`);
    break;
    case 2:
      let base = parseFloat(prompt("informe a base do retângulo"));
      let altura = parseFloat(prompt("informe a altura do retângulo"));
      alert(`A área do seu retangulo é: ${altura * base}`);
      break;
      case 3:
        let raio = parseFloat(prompt("informe o raio do seu circulo"));
        alert(`A area do circulo é: ${3.14 * (raio * raio)}`);
        break;
        default:
          alert("Opção inválida")
}