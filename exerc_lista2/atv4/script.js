let computadores = parseFloat(prompt("informe a quantidade de computadores na empresa"));
let consumo = parseFloat(prompt("informe o consumo médio por computador"));
let consumoTotal = computadores * consumo
let plano

if(consumoTotal < 100) {
          plano = "basico"
}else if (consumoTotal < 300) {
          plano = "plano empresarial"
}else {
          plano = "plano corporativo"
} alert(`${plano}`)