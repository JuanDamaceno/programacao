let horasPrevista = parseFloat(prompt("Informe a quantidade de horas prevista para a duração do projeto"));
let valorHora = parseFloat(prompt("informe quanto custará cada hora do projeto"));
let percentualComplexidade = parseFloat(prompt("informe a complexidade do projeto (10, 20 ou 30%"));
let custoBase = horasPrevista * valorHora
let acrescimo = custoBase * percentualComplexidade
let valorFinal = custoBase + acrescimo
let classificacao;

if(valorFinal <= 8000) {
          classificacao = "projeto pequeno"
}else if ( valorFinal <= 20000) {
          classificacao = "projeto médio"
}else {
          classificacao = "projeto grande"
}
alert(`O projeto é um ${classificacao}`);