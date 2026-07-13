let codigo = prompt("insira o código do periodo").toUpperCase();

switch (codigo) {
  case "M":
    alert("Oi infeliz,bom dia");
    break;
  case "T":
    alert("oi infeliz,bom tarde");
    break;
  case "N":
    alert("Oi infeliz,bom noite");
    break;
  default:
    alert("Insira um código válido infeliz");
}
