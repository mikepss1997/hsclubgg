import React from "react";
import Image from "next/image";

import {
  Crosshair,
  HUDElement,
  Button,
  Card,
  StreamCard,
  PlayerCard,
  MatchCard,
  ClipCard,
  TeamRankingList,
} from "@/components/ui";
import { getProfileIdentity } from "@/lib/auth/player";
import { readSessionCookie } from "@/lib/auth/session";
import { getGlobalTeamRankings } from "@/lib/integrations/team-rankings";

// Mock data for live streams
const liveStreams = [
  {
    streamerId: "coldzera",
    streamerName: "coldzera",
    streamerAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    gameTitle: "FURIA vs FaZe - Classic de Inferno",
    viewerCount: 12500,
    platform: "twitch" as const,
    thumbnail:
      "https://images.unsplash.com/photo-1538481143235-5d45c5976765?w=400&h=300&fit=crop",
    isLive: true,
  },
  {
    streamerId: "gaules",
    streamerName: "Gaules",
    streamerAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    gameTitle: "Warmup e tryhard com comunidade",
    viewerCount: 8300,
    platform: "twitch" as const,
    thumbnail:
      "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop",
    isLive: true,
  },
  {
    streamerId: "fe1d",
    streamerName: "fe1d",
    streamerAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    gameTitle: "Ana Strats e Workshop de Spray",
    viewerCount: 5200,
    platform: "youtube" as const,
    thumbnail:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=300&fit=crop",
    isLive: true,
  },
  {
    streamerId: "keznit",
    streamerName: "keznit",
    streamerAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    gameTitle: "Campeonato Regional - Semifinal",
    viewerCount: 15800,
    platform: "kick" as const,
    thumbnail:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    isLive: true,
  },
  {
    streamerId: "ropz",
    streamerName: "ropz",
    streamerAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    gameTitle: "Treinamento tático da equipe",
    viewerCount: 3100,
    platform: "twitch" as const,
    thumbnail:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
    isLive: true,
  },
];

// Mock data for upcoming matches
const upcomingMatches = [
  {
    team1Name: "FURIA",
    team2Name: "FaZe Clan",
    matchType: "Best of 3",
    startTime: "Hoje às 20:00",
    status: "scheduled" as const,
  },
  {
    team1Name: "Liquid",
    team2Name: "NAVI",
    matchType: "Best of 3",
    startTime: "Hoje às 22:00",
    status: "scheduled" as const,
  },
  {
    team1Name: "Vitality",
    team2Name: "Complexity",
    matchType: "Best of 1",
    startTime: "Amanhã às 18:00",
    status: "scheduled" as const,
  },
];

// Mock data for top players
const topPlayers = [
  {
    rank: 1,
    playerName: "s1mple",
    avatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    rating: 1.38,
    kills: 8542,
    points: 15200,
    matches: 487,
    team: "NAVI",
  },
  {
    rank: 2,
    playerName: "ropz",
    avatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    rating: 1.33,
    kills: 7821,
    points: 14800,
    matches: 412,
    team: "FaZe",
  },
  {
    rank: 3,
    playerName: "ZywOo",
    avatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    rating: 1.35,
    kills: 8123,
    points: 14500,
    matches: 456,
    team: "Vitality",
  },
];

// Mock data for clips
const featuredClips = [
  {
    clipTitle: "Clutch 1v5 Incrível na Final",
    creatorName: "coldzera",
    creatorAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    thumbnail:
      "https://images.unsplash.com/photo-1538481143235-5d45c5976765?w=400&h=300&fit=crop",
    views: 142500,
    createdAt: "Há 2 dias",
    category: "Clutch",
  },
  {
    clipTitle: "Deagle 4K em Cache Épico",
    creatorName: "fe1d",
    creatorAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    thumbnail:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=300&fit=crop",
    views: 98300,
    createdAt: "Há 1 dia",
    category: "Headshot",
  },
  {
    clipTitle: "Smoke Spray Perfeito em Mirage",
    creatorName: "ropz",
    creatorAvatar:
      "https://avatars.steamstatic.com/760694f7f7c2f3e3ff5c4d3b3a3a3a3a3a3a3a3a_full.jpg",
    thumbnail:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    views: 76200,
    createdAt: "Há 3 dias",
    category: "Tática",
  },
];

const modules = [
  "Partidas oficiais em tempo real",
  "Portal de notícias e cobertura",
  "Contas conectadas: Steam, FACEIT e Gamers Club",
  "Estatísticas individuais e ranking geral",
  "Lobbys privados e warmup servers",
  "Odds e monitoramento de bets com API aberta",
  "Integração nativa com Discord HS Club",
];

export default async function Home() {
  const [session, teamRankings] = await Promise.all([
    readSessionCookie(),
    getGlobalTeamRankings(),
  ]);
  const profile = session ? await getProfileIdentity(session.profileId) : null;
  const effectiveName = profile?.displayName ?? session?.displayName;
  const effectiveAvatar = profile?.avatarUrl ?? session?.avatarUrl;
  const effectiveSteamId = profile?.steamId ?? session?.steamId;
  const isDiscordLinked = Boolean(
    profile?.discordUserId || session?.discordLinked,
  );
  const userInitial = effectiveName?.trim()?.charAt(0)?.toUpperCase();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#2f0f0f_0%,_#120808_28%,_#070707_60%,_#030303_100%)] text-zinc-100">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,57,20,0.18),transparent_35%),linear-gradient(245deg,rgba(255,255,255,0.08),transparent_42%)]" />
      <div className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 bg-[#ff3a21]/10 rounded-full blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pb-20 pt-8 md:px-6 lg:px-8">
        {/* ============ HEADER ============ */}
        <header className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur md:px-6">
          <div>
            <p className="font-display text-2xl tracking-wide text-white md:text-3xl">
              HS CLUB
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400 md:text-sm">
              CS2 Portal
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {session ? (
              <>
                <details className="group relative">
                  <summary className="flex list-none cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-2 py-1 marker:content-none hover:bg-white/10">
                    <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/15 bg-zinc-800">
                      {effectiveAvatar ? (
                        <Image
                          src={effectiveAvatar}
                          alt={effectiveName ?? "Avatar Steam"}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center text-xs font-bold text-zinc-200">
                          {userInitial ?? "S"}
                        </span>
                      )}
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                        conectado com steam
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {effectiveName ??
                          `Steam ${effectiveSteamId?.slice(-4) ?? "user"}`}
                      </p>
                    </div>
                    <span className="pl-1 text-xs font-semibold text-zinc-300">
                      Menu
                    </span>
                  </summary>

                  <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-white/10 bg-[#120909]/95 p-2 shadow-[0_12px_45px_rgba(0,0,0,0.45)] backdrop-blur">
                    {!isDiscordLinked ? (
                      <a
                        href="/api/auth/discord/start"
                        className="block rounded-lg border border-[#ff3a21]/50 bg-[#ff3a21]/20 px-3 py-2 text-sm font-semibold text-[#ff7a61] transition hover:bg-[#ff3a21]/30"
                      >
                        Vincular Discord
                      </a>
                    ) : (
                      <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-300">
                        Discord vinculado
                      </p>
                    )}
                    <a
                      href="/api/auth/logout"
                      className="mt-2 block rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
                    >
                      Sair
                    </a>
                  </div>
                </details>
              </>
            ) : (
              <a
                href="/api/auth/steam/start"
                className="font-display rounded-lg border border-[#ff3a21] bg-[#ff3a21] px-4 py-2 text-sm font-bold tracking-wide text-black transition-all duration-250 hover:shadow-[0_0_20px_rgba(255,58,33,0.6)]"
              >
                Entrar
              </a>
            )}
            <a
              href="https://discord.gg/hsclubgg"
              target="_blank"
              rel="noreferrer"
              className="font-display rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold tracking-wide text-white transition-all duration-250 hover:border-white/40 hover:bg-white/20"
            >
              Discord
            </a>
          </div>
        </header>

        {/* ============ HERO SECTION ============ */}
        <section className="grid gap-8 md:grid-cols-[2fr_1fr] items-stretch">
          <article className="rounded-3xl border border-white/10 bg-black/40 p-6 shadow-[0_0_80px_rgba(255,62,32,0.12)] md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <Crosshair size="sm" active />
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#ff3a21]">
                Transmissões Ao Vivo
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[0.95] text-white sm:text-5xl md:text-6xl font-black">
              Assista os Melhores Streamers
            </h1>
            <p className="mt-4 text-base text-zinc-300 md:text-lg">
              Descubra e acompanhe as principais transmissões de Counter-Strike
              2. Integrado com Twitch, YouTube e Kick para alcançar toda a
              comunidade.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg">
                Ver Transmissões
              </Button>
              <Button variant="secondary" size="lg">
                Meus Streamers
              </Button>
            </div>
          </article>

          {/* Status Panel */}
          <div className="rounded-3xl border border-[#ff3a21]/35 bg-[#130707]/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Status</h3>
              <div className="h-2 w-2 rounded-full bg-[#00d94f] animate-pulse" />
            </div>
            <div className="space-y-3">
              <HUDElement
                label="Transmissões Ao Vivo"
                value="12 Ativas"
                status="active"
              />
              <HUDElement
                label="Comunidade"
                value="8.2K Membros"
                status="active"
              />
              <HUDElement
                label="Próximas Partidas"
                value="3 Hoje"
                status="warning"
              />
            </div>
          </div>
        </section>

        {/* ============ LIVE STREAMS SECTION ============ */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-red-600 animate-pulse" />
                <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                  Transmissões ao Vivo
                </h2>
              </div>
              <p className="text-sm text-zinc-400">
                Acompanhe os streamers em tempo real agora
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-semibold text-[#ff3a21] hover:text-[#ff7a61] transition"
            >
              Ver Todas →
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {liveStreams.map((stream) => (
              <StreamCard key={stream.streamerId} {...stream} />
            ))}
          </div>
        </section>

        {/* ============ UPCOMING MATCHES SECTION ============ */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
              Próximas Partidas
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Fique atualizado com os próximos confrontos
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {upcomingMatches.map((match, idx) => (
              <MatchCard key={idx} {...match} />
            ))}
          </div>
        </section>

        {/* ============ GLOBAL TEAM RANKINGS ============ */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                Ranking Global de Times
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Integração com ranking HLTV e ranking Valve
              </p>
            </div>
            <p className="text-xs text-zinc-500">
              Atualizado em{" "}
              {new Date(teamRankings.hltv.updatedAt).toLocaleString("pt-BR")}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <TeamRankingList ranking={teamRankings.hltv} />
            <TeamRankingList ranking={teamRankings.valve} />
          </div>
        </section>

        {/* ============ RANKINGS SECTION ============ */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                Top Players
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Os melhores jogadores da comunidade HS Club
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-semibold text-[#ff3a21] hover:text-[#ff7a61] transition"
            >
              Ver Ranking Completo →
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topPlayers.map((player) => (
              <PlayerCard key={player.rank} {...player} />
            ))}
          </div>
        </section>

        {/* ============ FEATURED CLIPS SECTION ============ */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
                Clips em Destaque
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Os melhores momentos da comunidade
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-semibold text-[#ff3a21] hover:text-[#ff7a61] transition"
            >
              Ver Todos →
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredClips.map((clip) => (
              <ClipCard key={clip.clipTitle} {...clip} />
            ))}
          </div>
        </section>

        {/* ============ FEATURES GRID ============ */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
              O que Oferecemos
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Tudo que você precisa em um único portal
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {modules.map((module, idx) => (
              <Card key={idx} hover>
                <div className="p-6">
                  <div className="mb-3 inline-block rounded-lg border border-[#ff3a21]/30 bg-[#ff3a21]/10 px-3 py-1">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[#ff3a21]">
                      Feature
                    </span>
                  </div>
                  <p className="text-base font-semibold text-white">{module}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* ============ FOOTER ============ */}
        <footer className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-zinc-400">
            © 2026 HS Club. Comunidade competitiva de Counter-Strike 2
          </p>
        </footer>
      </div>
    </main>
  );
}
