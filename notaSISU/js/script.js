function calcularCursos() {
    const natureza = Number(document.getElementById("natureza").value);
    const humanas = Number(document.getElementById("humanas").value);
    const linguagens = Number(document.getElementById("linguagens").value);
    const matematica = Number(document.getElementById("matematica").value);
    const redacao = Number(document.getElementById("redacao").value);

    const media = (natureza + humanas + linguagens + matematica + redacao) / 5;

    if (media >= 750) {
        alert(
            "Média: " + media +
            "\nCursos disponíveis:\nMedicina, Engenharia Aeronáutica, Direito"
        );
    }
    else if (media >= 600 && media < 750) {
        alert(
            "Média: " + media +
            "\nCursos disponíveis:\nEngenharia Civil, Administração, Psicologia"
        );
    }
    else if (media >= 450 && media < 600) {
        alert(
            "Média: " + media +
            "\nCursos disponíveis:\nPedagogia, Letras, Ciências Sociais"
        );
    }
    else {
        alert(
            "Média: " + media +
            "\nInfelizmente, sua nota está abaixo da nota de corte mínima."
        );
    }
}
