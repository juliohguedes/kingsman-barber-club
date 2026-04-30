# Kingsman Barber Club

Site institucional premium com painel administrativo para barbearia, desenvolvido com Next.js, TypeScript e Supabase. O projeto combina landing page comercial, agendamento via WhatsApp, área admin protegida e gerenciamento de conteúdo em banco de dados.

## Tecnologias

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- Supabase Auth
- Supabase Database
- Supabase Storage
- TanStack React Query
- shadcn/ui
- lucide-react

## Funcionalidades principais

- Site público responsivo com identidade visual premium
- Hero, serviços, equipe, galeria, depoimentos, localização e CTA final
- Formulário de agendamento inteligente
- Envio de mensagem estruturada para WhatsApp
- Registro de pedidos de agendamento no Supabase
- SEO base com metadata, Open Graph, robots, sitemap e JSON-LD
- Fallback seguro para conteúdo estático quando o banco ainda está vazio

## Painel admin

- Login administrativo com Supabase Auth
- Rotas protegidas para administradores
- Dashboard com visão geral do conteúdo
- Gestão de serviços
- Gestão de equipe e barbeiros
- Gestão de galeria com upload de imagens
- Gestão de horários e bloqueios
- Gestão de agendamentos e status
- Gestão de depoimentos
- Configurações gerais do site
- SEO básico gerenciável

## Supabase

O projeto usa Supabase para autenticação, banco de dados e storage. O schema inicial fica em:

```txt
supabase/schema.sql
```

Antes de usar o painel admin em um projeto real:

1. Crie um projeto no Supabase.
2. Rode `supabase/schema.sql` no SQL Editor.
3. Crie um usuário em Authentication.
4. Insira o `id` do usuário na tabela `admin_users`.
5. Configure as variáveis de ambiente em `.env.local`.

## Rodando localmente

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env.local` na raiz do projeto com base em `.env.example`.

Rode o servidor local:

```bash
npm run dev
```

Acesse:

```txt
http://localhost:3000
```

Painel admin:

```txt
http://localhost:3000/admin/login
```

## Variáveis de ambiente

Use `.env.example` como referência:

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Crie um `.env.local` com os valores reais apenas na sua máquina. Nunca suba `.env.local`, chaves reais, secret keys ou service role keys para o GitHub.

Observação: no Supabase atual, a chave pública pode aparecer como `Publishable key`. Use essa chave no valor de `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Segurança

- `.env.local` é ignorado pelo Git.
- `.env.example` deve conter apenas nomes de variáveis, sem valores reais.
- `SUPABASE_SERVICE_ROLE_KEY` não deve ser usada em componentes client.
- Chaves reais do Supabase não devem aparecer em README, código-fonte ou arquivos JSON.
- Revogue qualquer chave caso ela tenha sido publicada acidentalmente.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Status

Projeto funcional para portfólio e base comercial, com site público, painel admin, autenticação, banco, storage e fluxo de agendamento.

## Prints sugeridos

- Home desktop
- Home mobile
- Formulário de agendamento
- Login admin
- Dashboard admin
- Gestão de serviços
- Gestão da galeria com upload
- Gestão de agendamentos
- Configurações e SEO
