let codigo = prompt("informe a sigla da região (S,N,SE,CO,NE").toUpperCase();

switch(codigo) {
  case "S":
  alert("A regiao é SUL e o frete é R$20.00")
  break;
case "N":
  alert("A regiao é NORTE e o frete é R$45.00")
  break;
case "SE":
  alert("A regiao é SUDESTE e o frete é R$20.00")
  break;

case "CO":
  alert("A regiao é CENTRO-OESTE e o frete é R$20.00")
  break;

case "NE":
  alert("A regiao é NORDESTE e o frete é R$20.00")
  break;
  default:
    alert("Regiao de entrega inválida")
}
