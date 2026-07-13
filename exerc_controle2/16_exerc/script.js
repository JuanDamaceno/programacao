let salario = parseFloat(prompt("informe o salario dele"));
let prestacao = parseFloat(prompt("Informe a prestação dele"));
let tempoEmprego = parseFloat(prompt("informe o tempo dele atual na empresa (em anos)"));
let final;

if(prestacao <= salario *0.30 && tempoEmprego >= 2) {
final = "aprovado"
}else {
    final = "reprovado"
} alert(`O financiamento foi ${final}`)