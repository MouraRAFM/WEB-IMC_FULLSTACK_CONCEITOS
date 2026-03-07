
/*
Função chamada quando o botão é clicado
*/
function calcularIMC(){

    
    /* pega o valor digitado no campo nome */
    let nome = document.getElementById("nome").value
   /* pega os valores digitados como texto */
    let pesoTexto = document.getElementById("peso").value;
    let alturaTexto = document.getElementById("altura").value;

    /*
    Verifica se o campo esta vazio
    trim remove espaços em branco
    */
    if(pesoTexto.trim() === "" || alturaTexto.trim() === ""){
        document.getElementById("resultado").innerText =
        "Por favor, preencha peso e altura.";
        return; // interrompe a função
    }

    /* converte para número */
    let peso = Number(pesoTexto);
    let altura = Number(alturaTexto);

/*
    Se a altura for maior que 3
    digitou em centímetros
    Exemplo: 170 -> 1.70
    */
    if(altura > 3){
        altura = altura / 100;
    }


 /* verifica se os campos foram preenchidos */
    if(peso.Trim||altura==""){
        document.getElementById("resultado").innerText =
        "Por favor, informe peso e altura.";
        return;
    }

    /* calcula o IMC */
    let imc = peso / (altura * altura);

    /* variável que vai guardar a classificação */
    let classificacao = "";
    let cor = ""; // variável para definir a cor

    /*
    Qual faixa o IMC está
    
    */

    if(imc < 18.5){
        classificacao = "Abaixo do peso";
        cor="blue"
    }
    else if(imc < 25){
        classificacao = "Peso normal";
         cor="green"
    }
    else if(imc < 30){
        classificacao = "Sobrepeso";
         cor="orange"
    }
    else{
        classificacao = "Obesidade";
         cor="red"
    }

    /* pega o elemento resultado */
    let resultado = document.getElementById("resultado");

    /*
    mostramos o valor do IMC e a classificação
    toFixed(2) mostra apenas duas casas decimais
    */
    resultado.innerText = 
        "Seu IMC é: " + imc.toFixed(2) + 
        " | Classificação: " + classificacao;

         /* altera a cor do texto */
    resultado.style.color = cor;

    /* envia os dados para o servidor */
fetch("/salvar", {

    method: "POST", // tipo da requisição

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        nome: nome,                         // nome do usuário
        peso: peso,                         // peso digitado
        altura: altura,                     // altura digitada
        imc: imc.toFixed(2),                // IMC calculado
        classificacao: classificacao,       // classificação do IMC
        data: new Date().toLocaleString()   // data e hora do teste
    })

})
.then(res => res.json())
.then(dados => {

    console.log("Resposta do servidor:", dados)

})

}