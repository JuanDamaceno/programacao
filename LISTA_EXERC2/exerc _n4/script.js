let cabecasGado = parseFloat(prompt("informe quantas cabeças de gado"));
let herdeiros = parseFloat (prompt("informe quantos herdeiros"));
let porcentagem = (cabecasGado * 0.15);
let cabecasFinal = (cabecasGado - porcentagem);
alert (`Cada herdeiro vai receber ${cabecasFinal / herdeiros} Cabecas de gado /n
    `);