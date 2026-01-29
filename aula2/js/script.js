function verificar(){

    const valor = document.getElementById('ternario').value;

    (valor === "1")? alert("o numero digitado é 1"): alert("numero digitado é igual a 2");
}

function verificar2(){
    const valor2 = document.getElementById('ternario2').value;

    if (valor2 === "1"){
        alert("o numero digitado é igual a 1")
    }
    else {
        alert("o numero é 2")
    }
}

function pesquisar(){
    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if(nome === "digimon" || nome === "Digimon"){
        img.setAttribute('src', 'img/digimon.png');
    }
    else if (nome === "dragon ball" || nome === "Dragon Ball" || nome === "Dragon ball"){
        img.setAttribute('src', 'img/dragonball.png');
    }
    else if (nome === "google"){
        window.location.href = "https://www.google.com.br"
    }
    else{
        img.setAttribute('src', 'img/duvida.png');
    }
}