let codigo = parseFloat(prompt("informe o código do produto"));

switch(codigo) {
  case 100:
  alert("O produto é um mouse e o preço e R$50,00 ")
  break; 
  case 200:
  alert("O produto é um teclado e o preço e R$80,00 ")
  break; 
  case 300:
  alert("O produto é um monitor e o preço e R$900,00 ")
  break; 
  default:
    alert("insira um código válido")
}