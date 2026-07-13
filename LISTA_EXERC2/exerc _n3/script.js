let peso = parseFloat (prompt("insira seu peso atual"));
let pesoGordo = (peso * 0.15);
let pesoMagro = (peso * 0.20)
alert (`Se você emagrecer 20% o seu peso sera ${peso - pesoMagro}\n
se voce engordar 15% do seu peso sera de ${peso+ pesoGordo}
`);