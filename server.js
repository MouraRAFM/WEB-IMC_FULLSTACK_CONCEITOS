// importa o framework
const express = require("express")

// importa módulo do Node para trabalhar com arquivos
const fs = require("fs")

// cria aplicação express
const app = express()

// permite receber JSON do front-end
app.use(express.json())

// servidor de arquivos estáticos (index, css, js)
app.use(express.static("public"))

/*
ROTA para salvar o resultado do IMC
o navegador vai enviar dados para cá
*/
app.post("/salvar", (req, res) => {

    // pega dados enviados pelo front-end
    const dados = req.body

    // lê o arquivo onde vamos salvar os resultados
    fs.readFile("dados.json", "utf8", (erro, conteudo) => {

        let lista = []

        // se o arquivo já tiver dados
        if (!erro && conteudo) {
            lista = JSON.parse(conteudo)
        }

        // adiciona novo registro
        lista.push(dados)

        // salva novamente no arquivo
        fs.writeFile(
            "dados.json",
            JSON.stringify(lista, null, 2),
            () => { }
        )

    })

    // resposta para o navegador
    res.json({ mensagem: "salvo" })
})

/* rota para listar os dados salvos */
app.get("/listar", (req, res) => {

    fs.readFile("dados.json", "utf8", (erro, conteudo) => {

        if (erro) {
            return res.json([])
        }

        res.json(JSON.parse(conteudo))

    })

})

// inicia servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})

/* rota para verificar login */
app.post("/login", (req, res) => {

    const { senha } = req.body

    // senha fixa no servidor
    const senhaCorreta = "Ronaldo.a.f.moura@gmail.com"

    if (senha === senhaCorreta) {
        // senha correta
        res.json({ acesso: true })
    } else {
        // senha incorreta
        res.json({ acesso: false })
    }

})