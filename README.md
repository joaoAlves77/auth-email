# auth-email

https://github.com/user-attachments/assets/020af684-6707-47d8-a42c-31e645c23749

API de autenticação em Node.js e TypeScript com cadastro, login via JWT, rota protegida por middleware e um endpoint de contato que envia e-mails com Nodemailer.

## Tecnologias

- Node.js + TypeScript
- Express (com Helmet e CORS)
- Sequelize + PostgreSQL
- JSON Web Token (`jsonwebtoken`)
- Nodemailer (SMTP do Mailtrap em desenvolvimento)

## Estrutura

```
src/
├── server.ts                    # configuração do Express e inicialização do servidor
├── routes/api.ts                # definição das rotas
├── controllers/
│   ├── apiController.ts         # cadastro, login e listagem de usuários
│   └── emailController.ts       # envio de e-mail do formulário de contato
├── middlewares/auth.ts          # valida o token JWT (Bearer) nas rotas privadas
├── models/User.ts               # modelo Sequelize da tabela users
└── instances/pg.ts              # conexão com o PostgreSQL
```

## Requisitos

- Node.js 20.6 ou superior (o script `dev` usa `--env-file`)
- PostgreSQL rodando, com um banco criado
- Uma conta no [Mailtrap](https://mailtrap.io) (ou outro SMTP) para testar o envio de e-mails

## Configuração

1. Clone e instale as dependências:

```bash
git clone https://github.com/joaoAlves77/auth-email.git
cd auth-email
npm install
```

2. Copie o `.env.example` para `.env` e preencha:

```env
PORT=4000

PG_DB=auths
PG_USER=postgres
PG_PASSWORD=sua_senha
PG_PORT=5432

JWT_SECRET=uma_chave_secreta
```

3. Crie a tabela de usuários:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

4. Configure o SMTP em `src/controllers/emailController.ts` (host, porta, usuário e senha da sua inbox do Mailtrap).

5. Rode o servidor:

```bash
npm run dev
```

O servidor sobe em `http://localhost:4000` (ou na porta definida em `PORT`).

## Endpoints

Base: `http://localhost:4000`

> O servidor lê o corpo das requisições como **x-www-form-urlencoded**. No Postman, use Body → `x-www-form-urlencoded`.

| Método | Rota | Body | Auth | Resposta |
|---|---|---|---|---|
| GET | `/ping` | | | `{ "pong": true }` |
| POST | `/register` | `email`, `password` | | `201 { id, token }` |
| POST | `/login` | `email`, `password` | | `{ status: true, token }` ou `{ status: false }` |
| GET | `/list` | | Bearer token | `{ list: [emails] }` |
| POST | `/contato` | `from`, `subject`, `email` | | `{ sucess: true }` |

- `/register` retorna `400` se o e-mail já existir ou se faltar e-mail/senha.
- O token JWT expira em 2 horas.
- `/list` retorna `401 { error: "Não autorizado" }` sem um token válido no header `Authorization: Bearer <token>`.
- `/contato` envia um e-mail com o assunto (`subject`) e a mensagem (`email`) recebidos, com `replyTo` apontando para o endereço em `from`. Com o Mailtrap, o e-mail aparece na sua inbox de teste.

## Testando no Postman

1. `POST /register` com `email` e `password` → guarde o `token`.
2. `POST /login` com as mesmas credenciais → recebe um novo `token`.
3. `GET /list` com o header `Authorization: Bearer <token>` → lista os e-mails cadastrados.
4. `POST /contato` com `from`, `subject` e `email` → confira o e-mail na inbox do Mailtrap.

## Próximos passos

- Criptografar as senhas com bcrypt (hoje são salvas e comparadas em texto puro)
- Mover as credenciais do SMTP para variáveis de ambiente
- Adicionar validação dos dados de entrada e testes automatizados
- One
