let larguraPiso = parseFloat(prompt("informe a largura do piso (em metros)"));
let comprimentoPiso = parseFloat(prompt("informe o comprimento do piso (em metros)"));
let areaPeca = parseFloat(prompt("informe a area de cobertura da peça em (m2)"));
let percentualPerda = parseFloat(prompt("informe o percentual de perda do piso"));
let precoPeca = parseFloat (prompt("informe o preço do peca"));
let areaPiso = larguraPiso * comprimentoPiso
let areaComPerda = areaPiso + (areaPiso * percentualPerda / 100);
let quantidadePecas = Math.ceil(areaComPerda / areaPeca);
let custoTotal = quantidadePecas * precoPeca;
alert(`A area total do piso é ${areaPiso} metros quadrados`);
alert(`A area com perda será ${areaComPerda} metros quadrados`);
alert(`A quantidade de peças necessarias será de ${quantidadePecas}`);
alert(`O custo total será de ${custoTotal}`); 