function iniciar() {

    // Boas-vindas
    alert("Bem-vindo ao site!");

    // Entrada de dados
    let num1 = parseFloat(prompt("Digite o primeiro número:"));
    let num2 = parseFloat(prompt("Digite o segundo número:"));

    // Operações
    let soma = num1 + num2;
    let subtracao = num1 - num2;
    let multiplicacao = num1 * num2;
    let divisao = num1 / num2;

    // Saída na tela
    document.write("<h2>Resultados:</h2>");
    document.write("Soma: " + soma + "<br>");
    document.write("Subtração: " + subtracao + "<br>");
    document.write("Multiplicação: " + multiplicacao + "<br>");
    document.write("Divisão: " + divisao + "<br>");

    // Saída no console
    console.log("Soma:", soma);
    console.log("Subtração:", subtracao);
    console.log("Multiplicação:", multiplicacao);
    console.log("Divisão:", divisao);
}