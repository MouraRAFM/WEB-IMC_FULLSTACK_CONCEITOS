# ⚖️ Calculadora e Histórico de IMC — Projeto Fullstack (Node.js + PostgreSQL)

Aplicação web desenvolvida para consolidar conceitos de arquitetura cliente-servidor, permitindo o cálculo instantâneo do Índice de Massa Corporal (IMC), classificação visual por faixas e armazenamento seguro do histórico com acesso restrito por senha.

🔗 **Acesse online:** [https://onrender.com](https://onrender.com)  
*(Nota: Hospedado em plano gratuito; após 15 minutos sem acesso, o servidor entra em modo de espera e leva cerca de 30 a 50 segundos para iniciar na primeira visita).*

---

## 🚀 Funcionalidades

- **Cálculo em Tempo Real:** Determinação automática do IMC a partir de peso e altura, exibindo a categoria correspondente com destaque visual por cores.
- **Histórico Persistente na Nuvem:** Armazenamento automático dos registros (nome, data e classificação) em banco de dados relacional **PostgreSQL** via colunas `JSONB`.
- **Área Administrativa Protegida:** Modal de autenticação para restringir a visualização dos registros salvos mediante validação no back-end.
- **Modo Híbrido (Nuvem / Local):** Conecta-se ao **PostgreSQL (Neon)** em produção e utiliza fallback automático para arquivo local (`dados.json`) em ambiente de desenvolvimento.

---

## 🛠️ Stack Tecnológica

- **Back-end:** Node.js, Express 5, `pg` (node-postgres)
- **Banco de Dados:** PostgreSQL (hospedado na nuvem via **Neon**) / JSON local para testes offline
- **Front-end:** HTML5, CSS3 responsivo e JavaScript Vanilla (`fetch API`)
- **Infraestrutura & Deploy:** Render (CI/CD integrado ao GitHub)

---

## 📂 Estrutura de Pastas e Arquivos

```text
WEB-IMC_FULLSTACK_CONCEITOS/
├── public/                  # Arquivos estáticos entregues pelo Express
│   ├── index.html           # Interface principal com formulário de cálculo e modal de login
│   ├── style.css            # Estilização responsiva e cores indicativas por faixa de IMC
│   └── script.js            # Lógica de cálculo, consumo das rotas REST e controle do modal
├── .gitignore               # Ignora a pasta node_modules e arquivos sensíveis
├── dados.json               # Armazenamento local utilizado apenas fora da nuvem
├── package.json             # Metadados, dependências (express, pg) e script de inicialização
├── server.js                # Servidor Express, rotas API (/salvar, /listar, /login) e conexão PG
└── README.md                # Documentação oficial do repositório
```

---

## 🔌 Endpoints da API REST

- `POST /salvar` — Recebe o objeto JSON com o resultado do IMC e grava no banco de dados.
- `GET /listar` — Retorna a lista completa de cálculos registrados em ordem cronológica.
- `POST /login` — Valida a senha administrativa informada no modal contra a variável `SENHA_ADMIN`.

---

## 💻 Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com
   cd WEB-IMC_FULLSTACK_CONCEITOS
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor:**
   ```bash
   npm start
   ```
   Abra `http://localhost:3000` no navegador.
