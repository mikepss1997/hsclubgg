# HS CLUB Portal

Portal oficial da comunidade HS CLUB para Counter-Strike 2.

Objetivo da fase inicial: criar uma base solida para evoluir rapidamente os modulos de partidas ao vivo, contas conectadas (Steam/FACEIT/Gamers Club), estatisticas, ranking, noticias e integracao com Discord.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- MongoDB + Mongoose
- Yarn como package manager padrao

## Decisao de banco de dados

MongoDB foi escolhido como banco principal pela flexibilidade dos dados de players e plataformas externas.

Em uma fase posterior, podemos adicionar PostgreSQL apenas para partes altamente transacionais (exemplo: premios, wallet interna, historico financeiro), mantendo o core do produto no MongoDB.

## Setup local

1. Instale dependencias:

```bash
yarn
```

2. Configure o ambiente:

```bash
cp .env.example .env.local
```

3. Preencha ao menos:

- MONGODB_URI
- DISCORD_GUILD_INVITE
- APP_URL
- SESSION_SECRET

Para vinculo de Discord no login:

- DISCORD_CLIENT_ID
- DISCORD_CLIENT_SECRET

4. Rode o projeto:

```bash
yarn dev
```

5. Endpoints iniciais:

- Home: http://localhost:3000
- Health/API status: http://localhost:3000/api/health

## Estrutura inicial

- src/app: rotas e UI principal
- src/app/api/auth: login Steam, vinculo Discord e logout
- src/app/api/health: endpoint de status de integrações
- src/lib/auth: sessao JWT, Steam OpenID e vinculo de identidade
- src/lib/config/env.ts: leitura de variaveis de ambiente
- src/lib/db/mongoose.ts: conexao reutilizavel com MongoDB
- src/lib/integrations: contratos e stubs de integrações externas
- src/models/player-profile.ts: schema base do perfil de jogador

## Roadmap (fase 1 a fase 3)

1. Auth e contas conectadas
2. Ingestao de dados Steam/FACEIT/Gamers Club
3. Sincronizacao por fila (jobs + webhooks)
4. Paginas de perfil, ranking e estatisticas
5. Cobertura de partidas em tempo real
6. Noticias e CMS
7. Lobby system (private + warmup)
8. Odds module com provider externo
9. Sistema de premiacao

## Discord oficial

https://discord.gg/hsclubgg
