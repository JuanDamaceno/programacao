  let categoria = prompt("insira qual categoria e a sua(R,C ou I)").toUpperCase();
  let uso = parseFloat(prompt("insira o consumo em KWH"));

  switch(categoria) {
    case "R":
      alert(`O consumo sera de: ${(uso * 0.75).toFixed(2)}. \n
        Descrição: Residencial \n
        tarifa: $0.75 por consumo`)
        break;
        case "C":
      alert(`O consumo sera de: ${(uso * 0.92).toFixed(2)}. \n
        Descrição: comercial \n
        tarifa: $0.92 por consumo`)
        break;
        case "I":
      alert(`O consumo sera de: ${(uso * 0.68).toFixed(2)}. \n
        Descrição: industrial \n
        tarifa: $0.68 por consumo`)
        break;  
        default:
          alert("Categoria inválida")
  }