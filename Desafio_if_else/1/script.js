let area = parseFloat(prompt("informe a area total pintada (em metros quadrados)"));
let rendimento = parseFloat(prompt("informe o rendimento da tinta (em metros quadrados por litro)"));
let volumetria = parseFloat(prompt("informe a volumetria da lata de tinta (em litros)"));
let preco = parseFloat(prompt("Informe o preço da lata de tinta"));
let horas = parseFloat(prompt("informe a quantidade de horas estimadas para a execução do serviço"));
let pintores = parseInt(prompt("Informe a quantidade de pintores alocados na equipe"));
let valorHora = parseFloat(prompt("informe o valor da hora cobrado por pintor"));
let valorReservados = parseFloat(prompt("informe o valor reservado (orçamento máximo disponível pela família)"));

let latas = Math.ceil(rendimento * area / volumetria);
let custoTinta = latas * preco;
let custoPintores = horas * pintores * valorHora;
let analise = custoPintores + custoTinta;
let precoFinal;
let sobra;
let alert1
let formaPagamento

if (analise <= valorReservados) {
          precoFinal = analise * 0.95;
          sobra = valorReservados - analise;
          formaPagamento = (" A vista")
          alert1 = (`Preço final da obra: R$${precoFinal.toFixed(2)} \n
          Sobre de orcamento: R$${sobra.toFixed(2)}`) ;
}
else if(analise >= valorReservados * 1.5) {
          precoFinal = analise / 4;
          formaPagamento + ("Parcelado em 4x")
         alert1 = (`Preço final da obra: R$${(precoFinal * 4).toFixed(2)} \n
          O valor da parcela e: R$${precoFinal.toFixed(2)}`);
}
else if(analise >= valorReservados *1.3 && analise <= valorReservados * 1.49999){
          precoFinal = analise / 3;
          formaPagamento + ("Parcelado em 3x")
         alert1 =(`Preço final da obra: R$${(precoFinal * 3).toFixed(2)} \n
          O valor da parcela é: R$${precoFinal.toFixed(2)}`);
}
else if(analise < valorReservados * 1.3) {
          precoFinal = analise /2
          formaPagamento + ("Parcelado em 2x")
          alert1 =(`Preço final da obra: R$${(precoFinal * 2).toFixed(2)} \n
          O valor da parcela é: R$${precoFinal.toFixed(2)}`);
}

alert ( `A quantidade de latas de tinta é de: ${latas} e o custo total é de: R$${custoTinta.toFixed(2)} \n
          O custo da mão de obra será de: R$${custoPintores.toFixed(2)}\n
          O custo bruto da obra será de: R$${analise.toFixed(2)}\n
          o pagamento será:${formaPagamento}\n
           ` + alert1);
