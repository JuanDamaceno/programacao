let precoOriginal = parseFloat (prompt("informe o preço original"));
let precoPago = parseFloat(prompt("informe o preço pago"));
let desconto = (((precoOriginal - precoPago) *100) / precoOriginal);
alert (`O desconto será de: ${desconto.toFixed(1)}%`);