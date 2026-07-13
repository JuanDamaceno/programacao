let codigo = parseInt(prompt("insira o código da operação (1 a 3)"));
let saldoInicial = 1000;
switch (codigo) {
  case 1:
    alert(`O saldo inicial é R$${saldoInicial.toFixed(2)}`);
    break;

  case 2:
    let saque = parseFloat(prompt("Insira o valor do saque desejado"));
    switch (saque) {
      case saque <= saldoInicial:
        alert(`R$${(saldoInicial - saque).toFixed(2)}`);
        break;
      default:
        alert("Saldo inválido");
    }
    break;

  case 3:
    let deposito = parseFloat(prompt("insira o valor do deposito"));
    alert(`O saldo final será R$${(saldoInicial + deposito).toFixed(2)}`);
    break;
  default:
    alert("Opção inválida");
}
