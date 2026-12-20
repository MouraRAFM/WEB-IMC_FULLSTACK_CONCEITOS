// Importa o framework Express para criar o servidor web e as rotas da API
const express = require("express");

// Importa o módulo nativo do Node.js para ler e gravar arquivos locais (dados.json)
const fs = require("fs");

// Importa a classe Pool do pacote 'pg' para conectar ao banco PostgreSQL na nuvem (Neon)
const { Pool } = require("pg");

// Cria a instância principal da aplicação Express
const app = express();

// Permite que o servidor entenda requisições enviadas no formato JSON pelo front-end
app.use(express.json());

// Configura a pasta "public" para entregar os arquivos estáticos (index.html, style.css, script.js)
app.use(express.static("public"));

// Lê a URL de conexão do PostgreSQL configurada na hospedagem (Render)
const databaseUrl = process.env.DATABASE_URL;

// Cria a conexão com o PostgreSQL apenas se a variável DATABASE_URL existir (ambiente online)
const pool = databaseUrl
  ? new Pool({
      connectionString: databaseUrl,
      // Exige conexão criptografada SSL padrão dos bancos em nuvem como o Neon
      ssl: { rejectUnauthorized: false },
    })
  : null;

// Função que cria automaticamente a tabela no PostgreSQL caso ela ainda não exista
async function inicializarBanco() {
  // Se não houver banco na nuvem configurado, usa apenas o arquivo local dados.json
  if (!pool) return;

  // Executa o comando SQL para criar a tabela 'registros_imc' guardando o objeto JSON completo
  await pool.query(`
    CREATE TABLE IF NOT EXISTS registros_imc (
      id SERIAL PRIMARY KEY,
      dados JSONB NOT NULL,
      criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log("Tabela registros_imc verificada/criada no PostgreSQL.");
}

// Chama a inicialização do banco ao ligar o servidor
inicializarBanco().catch((erro) => {
  console.error("Erro ao inicializar o banco PostgreSQL:", erro);
});

/*
ROTA POST /salvar:
Recebe os dados do cálculo de IMC enviados pelo navegador e salva no banco (nuvem) ou no dados.json (local)
*/
app.post("/salvar", async (req, res) => {
  // Extrai o objeto enviado no corpo da requisição JSON
  const dados = req.body;

  try {
    // Se estiver online com PostgreSQL configurado, grava na tabela da nuvem
    if (pool) {
      await pool.query("INSERT INTO registros_imc (dados) VALUES ($1)", [
        JSON.stringify(dados),
      ]);
      // Devolve resposta de sucesso para o front-end
      return res.json({ mensagem: "salvo" });
    }

    // Caso contrário (rodando localmente no VS Code), mantém o salvamento no arquivo dados.json
    fs.readFile("dados.json", "utf8", (erro, conteudo) => {
      // Cria uma lista vazia caso o arquivo ainda não exista
      let lista = [];

      // Se o arquivo já existir e tiver conteúdo, converte o texto JSON para array JavaScript
      if (!erro && conteudo) {
        lista = JSON.parse(conteudo);
      }

      // Adiciona o novo cálculo de IMC no final da lista
      lista.push(dados);

      // Grava a lista atualizada de volta no arquivo dados.json formatada com indentação
      fs.writeFile("dados.json", JSON.stringify(lista, null, 2), () => {});
    });

    // Devolve resposta de sucesso para o navegador
    return res.json({ mensagem: "salvo" });
  } catch (erro) {
    console.error("Erro ao salvar registro de IMC:", erro);
    return res.status(500).json({ mensagem: "Erro ao salvar registro" });
  }
});

/*
ROTA GET /listar:
Busca todos os cálculos de IMC salvos para exibir no histórico protegido
*/
app.get("/listar", async (req, res) => {
  try {
    // Se estiver online com PostgreSQL, busca todos os registros da tabela ordenados por ID
    if (pool) {
      const resultado = await pool.query(
        "SELECT dados FROM registros_imc ORDER BY id ASC"
      );
      // Extrai apenas o campo 'dados' de cada linha para manter o mesmo formato array do dados.json
      const lista = resultado.rows.map((linha) => linha.dados);
      return res.json(lista);
    }

    // Caso contrário (ambiente local), lê diretamente o arquivo dados.json
    fs.readFile("dados.json", "utf8", (erro, conteudo) => {
      // Se o arquivo não existir ainda, retorna um array vazio
      if (erro) {
        return res.json([]);
      }

      // Converte o texto do arquivo para JSON e envia ao navegador
      return res.json(JSON.parse(conteudo));
    });
  } catch (erro) {
    console.error("Erro ao listar registros de IMC:", erro);
    return res.status(500).json([]);
  }
});

/*
ROTA POST /login:
Verifica se a senha digitada no modal confere com a senha configurada no servidor
*/
app.post("/login", (req, res) => {
  // Extrai a senha enviada pelo formulário de login do front-end
  const { senha } = req.body;

  // Lê a senha da variável de ambiente (no Render) ou usa a senha padrão apenas localmente
  const senhaCorreta = process.env.SENHA_ADMIN || "Ronaldo.a.f.moura@gmail.com";

  // Compara a senha digitada com a senha esperada
  if (senha === senhaCorreta) {
    // Retorna acesso liberado
    res.json({ acesso: true });
  } else {
    // Retorna acesso negado
    res.json({ acesso: false });
  }
});

// Define a porta dinâmica fornecida pela hospedagem (Render) ou usa 3000 no computador local
const PORTA = process.env.PORT || 3000;

// Inicia o servidor HTTP escutando na porta configurada
app.listen(PORTA, () => {
  console.log(`Servidor rodando na porta ${PORTA}`);
});
