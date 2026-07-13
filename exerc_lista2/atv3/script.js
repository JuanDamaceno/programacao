let quantidadeTarefas = parseFloat(prompt("informe a quantidade de tarefas feitas concluidas"));
let quantidadeBugs = parseFloat(prompt("informe a quantidade de bugs encontrados"));
let nota = parseFloat(prompt("informe qual a nota da avalição técnica"))
let indice = (quantidadeTarefas * 2) + (nota * 10) - (quantidadeBugs * 5);
let desempenho;

if(indice < 50) {
          desempenho = "desempenho insatisfatório"
}else if(indice <=99){
          desempenho = "desempenho bom"
}else {
          desempenho = "desempenho excelente"
} 
alert(`você teve um ${desempenho}`)