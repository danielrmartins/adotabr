# AdotaBR

Sistema nacional de cadastro de adotantes de animais. Permite que ONGs consultem o histórico de adoções de um adotante antes de aprovar uma adoção.

## Sobre o projeto

O AdotaBR centraliza informações sobre adotantes e ONGs em um único sistema. Uma ONG pode buscar um adotante pelo CPF e verificar adoções anteriores, devoluções e eventuais denúncias — promovendo adoções mais responsáveis.

### Perfis de usuário

- **Adotante** — se cadastra com CPF, dados pessoais e informações sobre moradia
- **ONG** — se cadastra com CNPJ e aguarda aprovação de um administrador
- **Admin** — gerencia aprovações de ONGs e resolve denúncias

## Stack

- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Banco de dados:** PostgreSQL via [Supabase](https://supabase.com)
- **ORM:** Prisma 7
- **Autenticação:** NextAuth v5 (Credentials provider)
- **Estilização:** Tailwind CSS 4
- **Segurança:** bcryptjs para hash de senhas e CPF

## Estrutura do banco

```
User         → email, password, role (ADOPTER | ONG | ADMIN)
Adopter      → fullName, cpfHash, cpfMasked, birthDate, phone, city, state, housingType, hasOtherPets
Ong          → name, cnpj, city, state, phone, status (PENDING | APPROVED | REJECTED)
Adoption     → adopterId, ongId, animalName, species, result, notes, adoptedAt
QueryLog     → registro de cada consulta feita por uma ONG
Report       → denúncias de ONGs contra adotantes
```

## Rodando localmente

### Pré-requisitos

- Node.js 20+
- Conta no [Supabase](https://supabase.com) com um projeto criado

### Instalação

```bash
# Clone o repositório
git clone <url-do-repo>
cd adotabr

# Instale as dependências
npm install
```

### Variáveis de ambiente

Crie um arquivo `.env` na raiz com:

```env
DATABASE_URL="postgresql://postgres:<senha>@db.<ref>.supabase.co:5432/postgres?sslmode=require"
DIRECT_URL="postgresql://postgres:<senha>@db.<ref>.supabase.co:5432/postgres?sslmode=require"

NEXTAUTH_SECRET="gere-com-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"
```

> Para gerar o `NEXTAUTH_SECRET`: `openssl rand -base64 32`

### Banco de dados

```bash
# Aplica as migrations
npx prisma migrate deploy

# Gera o Prisma Client
npx prisma generate
```

### Servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/login` | Login |
| `/cadastro` | Cadastro (Adotante ou ONG) |
| `/dashboard` | Área autenticada (requer login) |

## Scripts

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run start    # Inicia o build de produção
npm run lint     # Lint
```
