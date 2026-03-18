import { env } from "@/lib/config/env";

export type TeamRankingProvider = "HLTV" | "Valve";

export interface TeamRankingEntry {
  rank: number;
  teamName: string;
  points?: number;
  change?: string;
}

export interface TeamRankingResult {
  provider: TeamRankingProvider;
  updatedAt: string;
  sourceUrl?: string;
  isFallback: boolean;
  unavailableReason?: string;
  teams: TeamRankingEntry[];
}

function asArray(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  return [];
}

function pickEntries(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];

  const record = payload as Record<string, unknown>;
  const candidates = [record.rankings, record.teams, record.data, record.items];

  for (const candidate of candidates) {
    const arr = asArray(candidate);
    if (arr.length > 0) return arr;
  }

  return [];
}

function toNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/[^\d.-]/g, ""));
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function toStringSafe(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim().length > 0) return value;
  return undefined;
}

function mapEntry(raw: unknown, index: number): TeamRankingEntry | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Record<string, unknown>;

  const rank =
    toNumber(item.rank) ??
    toNumber(item.position) ??
    toNumber(item.place) ??
    index + 1;

  const teamName =
    toStringSafe(item.teamName) ??
    toStringSafe(item.team) ??
    toStringSafe(item.name) ??
    toStringSafe(item.organization);

  if (!teamName) return null;

  const points =
    toNumber(item.points) ??
    toNumber(item.score) ??
    toNumber(item.ratingPoints) ??
    toNumber(item["rank-points"]) ??
    toNumber(item.rank_points);

  const changeRaw =
    toStringSafe(item.change) ??
    toStringSafe(item.trend) ??
    toStringSafe(item.delta);

  return {
    rank,
    teamName,
    points,
    change: changeRaw,
  };
}

async function fetchProviderRanking(
  provider: TeamRankingProvider,
  url: string | undefined,
): Promise<TeamRankingResult> {
  if (!url) {
    return {
      provider,
      updatedAt: new Date().toISOString(),
      sourceUrl: undefined,
      isFallback: true,
      unavailableReason: "Fonte não configurada",
      teams: [],
    };
  }

  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 * 30 },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      throw new Error("Fonte retornou conteúdo não JSON");
    }

    const payload = (await response.json()) as unknown;
    const entries = pickEntries(payload)
      .map((entry, index) => mapEntry(entry, index))
      .filter((entry): entry is TeamRankingEntry => Boolean(entry))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 10);

    if (entries.length === 0) {
      throw new Error("Ranking response did not contain valid entries");
    }

    return {
      provider,
      updatedAt: new Date().toISOString(),
      sourceUrl: url,
      isFallback: false,
      teams: entries,
    };
  } catch (error) {
    const reason =
      error instanceof Error ? error.message : "Falha ao buscar ranking";

    return {
      provider,
      updatedAt: new Date().toISOString(),
      sourceUrl: url,
      isFallback: true,
      unavailableReason: reason,
      teams: [],
    };
  }
}

export async function getGlobalTeamRankings(): Promise<{
  hltv: TeamRankingResult;
  valve: TeamRankingResult;
}> {
  const [hltv, valve] = await Promise.all([
    fetchProviderRanking("HLTV", env.hltvRankingUrl),
    fetchProviderRanking("Valve", env.valveRankingUrl),
  ]);

  return { hltv, valve };
}
