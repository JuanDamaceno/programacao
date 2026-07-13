let categoria = prompt("Insira a categoria (A, B ou C)").toUpperCase();
let valor = parseFloat(prompt("insira o valor da compra"));

switch(categoria) {
  case "A":
    alert(`Categoria: Cliente Premium \n
      desconto: 5% = ${(valor * 0.05).toFixed(2)} \n
     valor final = ${valor - (valor *0.05).toFixed(2)}`)
     break;
     case "C":
    alert(`Categoria: Cliente Ouro \n
      desconto: 10% = ${(valor * 0.10).toFixed(2)} \n
     valor final = ${valor - (valor *0.10).toFixed(2)}`)
     break;
     case "B":
    alert(`Categoria: Cliente Diamante \n
      desconto: 15% = ${(valor * 0.15).toFixed(2)} \n
     valor final = ${valor - (valor *0.15).toFixed(2)}`)
     break;
     default:
 alert("Insira uma categoria válida")
}