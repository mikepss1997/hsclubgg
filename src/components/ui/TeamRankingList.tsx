import React from "react";

import type { TeamRankingResult } from "@/lib/integrations/team-rankings";

interface TeamRankingListProps {
  ranking: TeamRankingResult;
}

function formatPoints(points?: number): string {
  if (typeof points !== "number") return "-";
  return points.toLocaleString("pt-BR");
}

export function TeamRankingList({ ranking }: TeamRankingListProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-4 md:p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-bold text-white md:text-xl">
            Ranking {ranking.provider}
          </p>
          <p className="text-xs text-zinc-400">
            {ranking.isFallback
              ? "Dados indisponíveis no momento"
              : "Atualização automática"}
          </p>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-300">
          Global
        </span>
      </div>

      {ranking.teams.length === 0 ? (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          {ranking.unavailableReason ??
            "Sem dados válidos. Configure um endpoint confiável para este ranking."}
        </div>
      ) : (
        <div className="space-y-2">
          {ranking.teams.map((team) => (
            <div
              key={`${ranking.provider}-${team.rank}-${team.teamName}`}
              className="grid grid-cols-[42px_1fr_auto_auto] items-center gap-3 rounded-lg border border-white/10 bg-black/50 px-3 py-2"
            >
              <span className="font-display text-base font-bold text-[#ff3a21]">
                #{team.rank}
              </span>
              <p className="truncate text-sm font-semibold text-white md:text-base">
                {team.teamName}
              </p>
              <p className="text-xs text-zinc-300 md:text-sm">
                {formatPoints(team.points)}
              </p>
              <p className="min-w-9 text-right text-xs font-semibold text-zinc-400 md:text-sm">
                {team.change ?? "-"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
