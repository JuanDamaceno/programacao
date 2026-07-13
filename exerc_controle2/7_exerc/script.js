
let idade = parseFloat(prompt("Insira a idade"));
let valor = 40
let pago;

if (idade <= 10 || idade >59 ) {
         pago = valor /2 
          alert(`A criança paga ${pago}, meia entrada`)
} else{
          pago = valor
              alert(`Paga ${pago}, valor cheio`)
}
          
