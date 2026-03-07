/* busca os dados da API */
fetch("/listar")

.then(res => res.json())

.then(dados => {

    /* pega o corpo da tabela */
    const tabela = document.querySelector("#tabela tbody")

   /* percorre cada registro e cria linhas na tabela */
dados.forEach(item => {

    // cria linha da tabela
    const linha = document.createElement("tr")

    // insere células com os dados
    linha.innerHTML = `
        <td>${item.nome}</td>
        <td>${item.peso}</td>
        <td>${item.altura}</td>
        <td>${item.imc}</td>
        <td>${item.classificacao}</td>
        <td>${item.data}</td>
    `
     // altera a cor de fundo dependendo da classificação
    if(item.classificacao === "Abaixo do peso"){
        linha.style.backgroundColor = "#ADD8E6" // azul claro
    } else if(item.classificacao === "Peso normal"){
        linha.style.backgroundColor = "#90EE90" // verde claro
    } else if(item.classificacao === "Sobrepeso"){
        linha.style.backgroundColor = "#FFD700" // amarelo
    } else if(item.classificacao === "Obesidade"){
        linha.style.backgroundColor = "#FF6347" // vermelho tomate
        linha.style.color = "white"           // texto branco para contraste
    }

    // adiciona a linha ao corpo da tabela
    tabela.appendChild(linha)

})

})