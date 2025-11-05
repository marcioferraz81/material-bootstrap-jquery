$("#calcular").click(function () {
    var valor1 = parseFloat($("#txtvalor1").val());
    var valor2 = parseFloat($("#txtvalor2").val());

    if (isNaN(valor1) || isNaN(valor2)) {
        alert("Por favor, insira valores válidos.");
        return;
    }

    var resultado = parseFloat(valor1 + valor2);

    $("#txtresultado")
        .text("Valor final é " + resultado)
        .css({ 'font-weight': 'bold', 'font-size': '18pt', 'color': '#f000ff' });
});