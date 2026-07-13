let distancia = parseFloat(prompt("insira a distancia para a conversação"));
let opcao = parseInt(prompt("insira a opcção que deseja converter (1-KM para M, 2-M para KM)"));

switch(opcao) {
  case 1:
    alert(`Distancia: ${distancia * 1000}M`);
    break;
    case 2:
      alert(`Distancia: ${distancia * 0.01}KM`)
      break;
      default:
        alert("opção de conversão inválida")
}