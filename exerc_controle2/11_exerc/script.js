let idade = parseFloat(prompt("informe a idade do infeliz desgracado enviado de satanas"));
let categoria;
if(idade <= 12){
    categoria = "infantil"
}else if(idade <=17){
    categoria = "juvenil"
}else{
    categoria = "adulto"
}alert(`A idade dele é ${idade} e a categoria é ${categoria}`);