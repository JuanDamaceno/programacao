let codigo = prompt("Insira o código do transporte (C,M ou B)");

switch(codigo) {
  case "M":
    alert("O meio de trasporte sera Moto");
    break;
    case "C":
    alert("O meio de trasporte sera Carro");
    break;
    case "B":
    alert("O meio de trasporte sera bicicleta");
    break;
    default:
      alert("insira um código válido")
}