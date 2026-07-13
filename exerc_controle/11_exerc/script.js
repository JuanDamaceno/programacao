let termometro = parseFloat(prompt("informe a temperatura do termometro"));
let temperatura

if(termometro < 100) {
  alert("A temperatura está muito abaixo do normal")
}else if (termometro >= 100 && termometro <= 200) {
  alert("A temperatura está baixa ")
}else if (termometro >200 && termometro < 500) {
  alert ("A temperatura está normal");
}else {
  ("A temperatura está muito alta")
}