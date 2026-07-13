const p1 = 2;
const p2 = 3;
const p3 = 5;
let resultadop1 = parseFloat(prompt("Quanto o aluno tirou na primeira prova?"));
let resultadop2 = parseFloat(prompt("Quanto o aluno tiro na segunda prova?"));
let resultadop3 = parseFloat(prompt("Quanto o aluno tirou na terceira prova?"));

let media = (((resultadop1 * p1) + (resultadop2 * p2) + (resultadop3 * p3))/10);

alert(" A media do aluno será: " +media.toFixed(1));