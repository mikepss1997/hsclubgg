# Arquitetura inicial do HS CLUB Portal

## Objetivos da arquitetura

- Evoluir por modulos independentes
- Facilitar ingestao de dados de APIs externas
- Minimizar acoplamento entre provedores
- Escalar leitura pesada (ranking/stats/matches)

## Modulos planejados

1. identity

- Login obrigatorio via Steam (OpenID)
- Conta HS Club
- Vinculo de Discord dentro da sessao Steam para automacoes de cargos
- Vinculo Steam/FACEIT/Gamers Club/Discord

2. profile

- Perfil publico
- Personalizacao
- Historico do player

3. stats

- Snapshot de nivel/elo por plataforma
- KPIs de performance
- Comparativo entre players

4. leaderboard

- Ranking global
- Ranking por modo/mapa/temporada

5. live-matches

- Ingestao de partidas oficiais
- Websocket/SSE para tempo real
- Eventos por round

6. content

- Noticias
- Cobertura de eventos
- Destaques da comunidade

7. lobby

- Criação de lobby
- Matchmaking interno
- Integracao com servidores privados/warmup

8. rewards (futuro)

- Missoes
- Pontos
- Premiacao

9. odds (futuro)

- Leitura de APIs abertas
- Painel de odds em tempo real

## Fluxo de dados recomendado

1. APIs externas -> jobs de ingestao
2. jobs normalizam dados por provider
3. dados salvos em colecoes Mongo por dominio
4. APIs internas servem frontend e discord bots
5. cache para endpoints de alta leitura

## Colecoes base (Mongo)

- player_profiles
- player_platform_snapshots
- player_match_history
- matches_live
- teams
- news_posts
- lobbies
- rewards_wallets (futuro)

## Integrações externas

- Steam Web API
- FACEIT Open API
- Gamers Club API (quando disponivel)
- Discord (bot + webhooks + OAuth)
- Allstar (replays, se API atender requisitos)

## Observabilidade minima recomendada

- Logs estruturados por modulo
- Correlation ID por request
- Dashboard de falhas de sincronizacao
- Alertas para provider offline
