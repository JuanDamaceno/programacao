let gas = prompt("insira o tipo de gasolina (G ou E): ").toUpperCase();
let tanque = parseFloat(prompt("insira a capacidade do tanque em litros"));
let preco

if (gas == "G") {
  preco = (tanque *5.65).toFixed(2);
   alert(`O valor sera o total de R$ ${preco}`);
} else if(gas == "E") {
  preco = (tanque * 4.38).toFixed(2);
   alert(`O valor sera o total de R$ ${preco}`);
}else {
alert("insira se é G ou E"); }