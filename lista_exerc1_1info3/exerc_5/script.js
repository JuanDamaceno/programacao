let valorPintor = 16.00;
let valorPedreiro = 20.00;
let horasPedreiro = parseFloat(prompt("quantas horas o pedreiro ira trabalhar"));
let horasPintor = parseFloat(prompt("quantas horas o pintor ira trabalha?"));

alert(`O valor do pedreiro será é ${(horasPedreiro * valorPedreiro).toFixed(2)}\n
O valor do pintor será é ${(horasPintor * valorPintor).toFixed(2)}\n
O valor final da obre será: R$ ${(horasPedreiro * valorPedreiro + valorPintor * horasPintor).toFixed(2)}`);