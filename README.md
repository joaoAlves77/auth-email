# auth-email

https://github.com/user-attachments/assets/020af684-6707-47d8-a42c-31e645c23749


API simples para autenticação com envio de e-mail (cadastro, login e verificação por e-mail).

Este repositório contém um servidor Node.js/TypeScript que implementa endpoints básicos de autenticação e integração com um banco de dados PostgreSQL. Ele foi organizado em pastas para controladores, rotas, middlewares, modelos e instâncias (por exemplo, conexão com o banco).

## O que está neste projeto

- `src/server.ts` - ponto de entrada do servidor.
- `src/controllers/apiController.ts` - controladores de exemplo/rotas públicas.
- `src/controllers/emailController.ts` - lógica relacionada a envio de e-mails e processamento de verificação.
- `src/instances/pg.ts` - instância/cliente do PostgreSQL.
- `src/middlewares/auth.ts` - middleware de autenticação para proteger rotas.
- `src/models/User.ts` - modelo de usuário (tipos e mapeamento para DB).
- `src/routes/api.ts` - definição das rotas da API.

> Observação: o projeto assume que você tem um servidor SMTP (ou serviço de e-mail) configurado para envio de mensagens em desenvolvimento/produção.

## Requisitos

- Node.js
- npm
- PostgreSQL disponível e uma database criada

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis (exemplo):

```
PORT = 4000

PG_DB=auths
PG_USER=postgres
PG_PASSWORD=*****
PG_PORT=5432

JWT_SECRET=****
```

Adapte os valores conforme seu ambiente.

## Instalação

1. Clone o repositório:

```
git clone https://github.com/joaoAlves77/auth-email.git
cd auth-email
```

2. Instale dependências:

Usando npm:

```
npm install
```

3. Configure o `.env` conforme mostrado na seção anterior.

4. Prepare o banco de dados:

- Execute suas migrations (se houver) ou crie as tabelas necessárias manualmente. O projeto contém um modelo `User` em `src/models/User.ts` que mostra os campos esperados (por exemplo: id, email, senha, isVerified, verificationToken, createdAt).

Se não houver migrations, crie a tabela básica de usuários manualmente (exemplo SQL):

```sql
CREATE TABLE users (
	id SERIAL PRIMARY KEY,
	email VARCHAR(255) UNIQUE NOT NULL,
	password VARCHAR(255) NOT NULL
);
```

## Executando o projeto

Para rodar em modo de desenvolvimento (com ts-node/ts-node-dev, se configurado):

Usando npm (script `dev` caso exista):

```
npm run dev
```

O servidor por padrão ficará disponível em `http://localhost:4000`.

## Endpoints principais

Os nomes exatos das rotas dependem de `src/routes/api.ts` mas, tipicamente, você encontrará endpoints como:

- POST /register - criar novo usuário (body: { email, password })
- POST /login - autenticar usuário (body: { email, password })
- POST /contato - enviar mensagem de contato (body: { from, subject, email })
- GET /list - listar usuários cadastrados

Abra `src/routes/api.ts` para confirmar os caminhos exatos usados no projeto.

## Testes manuais com Postman

1. Abra o Postman.
2. Crie uma nova coleção (por exemplo: `auth-email`).
3. Adicione as seguintes requisições:

- Cadastro (Register)

  - Método: POST
  - URL: http://localhost:3000/api/register
  - Body (JSON):
    {
    "email": "usuario@example.com",
    "password": "senha123"
    }

- Login

  - Método: POST
  - URL: http://localhost:3000/api/login
  - Body (JSON):
    {
    "email": "usuario@example.com",
    "password": "senha123"
    }
  - Resposta esperada: um JWT ou similar (token) que você deve copiar para autorizar requisições protegidas.

4. Teste o fluxo completo:
   - Registre o usuário.
   - Verifique se o servidor tentou enviar o e-mail (logs ou caixa de entrada configurada).
   - Use o token de verificação para acessar o endpoint de verificação.
   - Faça login e use o token para acessar `/api/me`.

Dica: se você não quer configurar um SMTP real em desenvolvimento, pode usar serviços como Mailtrap ou Ethereal Email (nodemailer) para capturar e-mails de teste.
