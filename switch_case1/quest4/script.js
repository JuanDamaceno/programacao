let codigo = parseFloat(prompt("insira o código da bebida"));

switch (codigo) {
  case 1:
    alert("A bebida é água");
    break;
  case 2:
    alert("A bebida é refrigerante");
    break;
  case 3:
    alert("A bebida é suco");
    break;
  default:
    alert("Insira um código válido infeliz");
}

