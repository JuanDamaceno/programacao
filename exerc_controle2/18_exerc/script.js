let idadeMotorista = parseFloat(prompt("informe a idade do motorista"));
let historicoAcidentes = parseFloat(prompt("informe o  historico de acidente nos ultimos anos"));
let possuiItensSeguranca = (prompt("tem ABS e airbag (sim ou não)"));
let mensagem;
let valor;
let adicional 

if (idadeMotorista < 25 || historicoAcidentes > 2) {
mensagem = "Perfil de alto risco"
valor = "R$450.00"
if (possuiItensSeguranca == "não") {
    valor = "R$550.00"
}
}else if ((idadeMotorista >= 25 && historicoAcidentes == 1 || historicoAcidentes == 2) || (idadeMotorista < 25 && historicoAcidentes == 0)) {
    mensagem = "Perfil de medio risco"
    valor = "R$300.00"
    if(possuiItensSeguranca == "sim") {
        valor = "R$270.00"
    }
}else {
    mensagem = "Perfil de baixo risco"
    valor = "R$180"
}

alert (`${mensagem} \n
    Valor Mensal : ${valor}`);