let aulasDias = parseFloat(prompt("Quantas aulas ele deu por dia?"));
let duracao = parseFloat(prompt("informe a duração das aulas"));
let dias = parseFloat(prompt("informe quantos dias ele trabalhou"));

let cargaHorariaMin = (aulasDias * duracao) *dias;
let cargaHorariaHoras = cargaHorariaMin /60;

alert(`Ele trabalhou ${cargaHorariaMin} minutos`);
alert(`Ele trabalhou ${cargaHorariaHoras .toFixed(2)} horas`);