let valorFinal = parseFloat (prompt("valor pago(R$)"));
let precoQuilo = parseFloat (prompt("valor do quilo (R$)"));
let pesoConsumido = valorFinal / precoQuilo;

alert("o peso de comida que foi consumido foi de " +pesoConsumido.toFixed(2));