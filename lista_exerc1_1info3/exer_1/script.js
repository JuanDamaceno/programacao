const quilo = parseFloat (28.00);
let peso = (prompt ("peso do prato em kg"));  
let preco = (peso * quilo);
alert("O valor a ser pago é: R$ " +preco.toFixed(2));