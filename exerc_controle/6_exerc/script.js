let altura = parseFloat(prompt("informe sua (em METROS)"));
let sexo = prompt("informe seu sexo (M ou F)")
let peso;

if (sexo == "M") {
  peso = 72.7 * altura - 58;
} else {
  peso = 62.1 * altura - 44.7;
}
alert(`o seu peso ideal é ${peso.toFixed(2)}kg`);
