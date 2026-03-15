function Random()
{
    // pega o numero aleatório
    let NumeroRandom = Math.floor(Math.random() * 100);

    // pega a div do nuemro aleatorio
    let DivNumeroRandom = document.getElementById("NumeroRandom")

    // pegar botão random

    // pega a div
    let resposta = document.getElementById("resposta");


    // mostra o numero aleatório no html
    DivNumeroRandom.innerHTML = `Número aleatório: <br>${NumeroRandom}`

    // verifica se é par ou impar
    if(NumeroRandom % 2 === 0)
    {
        resposta.innerHTML = `O numero ${NumeroRandom} é par`;
    }
    else
    {
        resposta.innerHTML = `O numero ${NumeroRandom} é impar`;
    }
}

fetch("../sidebar.html")
.then(response => response.text())
.then(data => {
    document.getElementById("sidebar").innerHTML = data;
});