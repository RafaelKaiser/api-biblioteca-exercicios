# API Biblioteca - Lista de Exercícios

Projeto de backend com 25 exercícios sobre Node.js, Express e autenticação JWT.

## Como rodar
```bash
# Instalar dependências
npm install

# Configurar .env (copie o .env.example)
cp .env.example .env

# Criar tabelas do banco
npx knex migrate:latest

# Iniciar servidor
npm run dev
```

## Tecnologias

- Node.js + Express
- SQLite3 + Knex
- JWT + Bcrypt
- Axios, Helmet, CORS

## O que foi feito

### ✅ Seção 1: Setup (Ex. 1-5)
- Configuração do projeto
- Migrations: usuarios, livros, emprestimos

### ✅ Seção 2: Autenticação (Ex. 6-10)
- Cadastro com senha criptografada
- Login com JWT
- Middleware de autenticação
- Segurança com Helmet e CORS

### ✅ Seção 3: CRUD de Livros (Ex. 11-15)
- Cadastrar, listar, buscar, atualizar e deletar livros

### ✅ Seção 4: Empréstimos (Ex. 16-20)
- Emprestar e devolver livros
- Listar empréstimos ativos
- Histórico de empréstimos

### ✅ Seção 5: APIs Externas (Ex. 21-25)
- Busca de CEP (ViaCEP)
- Cadastro por ISBN (Google Books)
- Cotações de moedas (AwesomeAPI)
- Dashboards com múltiplas APIs

## Testar no Postman

**Cadastro:**
```
POST /usuarios/cadastro
Body: { "email": "teste@email.com", "senha": "123" }
```

**Login:**
```
POST /usuarios/login
Body: { "email": "teste@email.com", "senha": "123" }
```

**Rotas privadas:** Adicione o token no header `Authorization: Bearer TOKEN`