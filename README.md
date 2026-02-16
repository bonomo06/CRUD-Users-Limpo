# API de Cadastro de Usuários

API REST simples de um CRUD de usuários, sem relacionamentos, sem autenticação (JWT ou similares) e sem encriptação de senha (bcrypt ou similares). O objetivo é servir como base limpa para que você adicione as funcionalidades que desejar.

## Tecnologias

- **Node.js** — Runtime JavaScript
- **TypeScript** — Superset tipado do JavaScript
- **Express 5** — Framework web para criação de rotas e middlewares
- **Prisma** — ORM para acesso ao banco de dados
- **SQLite** — Banco de dados leve baseado em arquivo
- **class-validator** — Validação de dados via decorators
- **class-transformer** — Transformação de objetos planos em instâncias de classes
- **Nodemon** — Reinício automático do servidor em desenvolvimento
- **ts-node + SWC** — Execução de TypeScript diretamente no Node.js com compilação rápida

## Estrutura do Projeto

```
src/
├── server.ts                 # Ponto de entrada da aplicação
├── controllers/
│   └── user.controller.ts    # Controladores (recebe requisição, retorna resposta)
├── dtos/
│   └── user.dto.ts           # Data Transfer Objects (validação de dados de entrada)
├── entities/
│   └── user.entity.ts        # Instância do Prisma Client
├── middlewares/
│   └── validate.middleware.ts # Middleware de validação usando class-validator
├── repositories/
│   └── user.repository.ts    # Acesso direto ao banco de dados via Prisma
├── routes/
│   ├── index.ts              # Agrupador de rotas
│   └── user.routes.ts        # Rotas do recurso usuário
└── services/
    └── user.service.ts       # Regras de negócio
prisma/
└── schema.prisma             # Schema do banco de dados
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- npm (vem junto com o Node.js)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd api_cadastro_login

# Instale as dependências
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto com a URL do banco de dados:

```env
DATABASE_URL="file:./dev.db"
```

Em seguida, gere o client do Prisma e crie o banco:

```bash
# Gerar o Prisma Client
npx prisma generate

# Criar o banco de dados e aplicar o schema
npx prisma db push
```

## Executando

```bash
# Modo de desenvolvimento (com hot-reload)
npm run dev
```

O servidor iniciará em `http://localhost:3000`.

## Endpoints

Base URL: `http://localhost:3000/api/users`

| Método   | Rota          | Descrição                  |
| -------- | ------------- | -------------------------- |
| `POST`   | `/api/users`  | Criar um novo usuário      |
| `GET`    | `/api/users`  | Listar todos os usuários   |
| `PATCH`  | `/api/users/:id` | Atualizar um usuário    |
| `DELETE` | `/api/users/:id` | Deletar um usuário      |

### Corpo da requisição (POST / PATCH)

```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "123456"
}
```

### Validações

| Campo      | Regras                                  |
| ---------- | --------------------------------------- |
| `name`     | String, obrigatório                     |
| `email`    | E-mail válido, obrigatório              |
| `password` | String, obrigatório, mínimo 6 caracteres |

> No `PATCH`, todos os campos são opcionais.

## Observações

- A senha é armazenada **em texto puro**. Para uso em produção, implemente a encriptação de sua preferência (ex: bcrypt, argon2).
- Não há autenticação nem autorização. Adicione JWT, sessions ou qualquer estratégia conforme sua necessidade.
- Não há relacionamentos entre tabelas. O modelo `User` é independente e pode ser estendido livremente.
- O banco utilizado é **SQLite** (arquivo local). Para trocar por outro (PostgreSQL, MySQL, etc.), altere o `provider` e a `DATABASE_URL` no `schema.prisma`.
