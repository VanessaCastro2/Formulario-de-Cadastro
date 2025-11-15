# Cadastro de Clientes -- Node.js + Express + JSON

Projeto simples e didático onde é possível cadastrar clientes através de
um formulário em HTML moderno. Os dados são enviados para um servidor
Node.js com Express, que realiza validação e salva tudo em um arquivo
JSON local.

## Funcionalidades

-   Cadastro de clientes (nome, e-mail, CPF, idade)
-   Validação no servidor
-   Armazenamento em arquivo JSON
-   Interface moderna com fundo escuro

## Tecnologias

-   Node.js
-   Express
-   HTML + CSS
-   Fetch API
-   JSON

## Como executar

1.  Instale as dependências:

        npm install express

2.  Execute o servidor:

        node server.js

3.  Abra no navegador:

        http://localhost:3000

## Estrutura do projeto

    /public
      ├── index.html
      ├── script.js
      └── style.css

    /data
      └── clientes.json

    server.js
    README.md
