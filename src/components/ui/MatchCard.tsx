import React from "react";

interface MatchCardProps {
  team1Name: string;
  team2Name: string;
  team1Logo?: string;
  team2Logo?: string;
  matchType: string;
  startTime: string;
  status: "scheduled" | "live" | "finished";
  score?: { team1: number; team2: number };
}

export function MatchCard({
  team1Name,
  team2Name,
  matchType,
  startTime,
  status,
  score,
}: MatchCardProps) {
  const statusStyles = {
    scheduled: "from-blue-600/80 to-blue-900/40",
    live: "from-red-600/80 to-red-900/40",
    finished: "from-purple-600/80 to-purple-900/40",
  };

  const statusBadge = {
    scheduled: { text: "EM BREVE", color: "bg-blue-600" },
    live: { text: "AO VIVO", color: "bg-red-600" },
    finished: { text: "FINALIZADO", color: "bg-purple-600" },
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 transition-all duration-300 hover:border-[#ff3a21]/50 hover:shadow-[0_0_30px_rgba(255,58,33,0.25)]">
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${statusStyles[status]}`}
      />

      <div className="relative p-4">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
            {matchType}
          </span>
          <span
            className={`${statusBadge[status].color} flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold text-white`}
          >
            {status === "live" && (
              <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            )}
            {statusBadge[status].text}
          </span>
        </div>

        {/* Match details */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex-1 text-right">
            <p className="truncate font-display font-bold text-white text-base mb-0.5">
              {team1Name}
            </p>
            <p className="text-xs text-zinc-400">Team 1</p>
          </div>

          {/* Score or VS */}
          <div className="mx-4 flex flex-col items-center gap-2">
            {score ? (
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-[#ff3a21] text-2xl">
                  {score.team1}
                </span>
                <span className="text-xs text-zinc-400 uppercase">vs</span>
                <span className="font-display font-bold text-[#ff3a21] text-2xl">
                  {score.team2}
                </span>
              </div>
            ) : (
              <span className="text-xs font-bold text-zinc-400 uppercase">
                vs
              </span>
            )}
          </div>

          <div className="flex-1 text-left">
            <p className="truncate font-display font-bold text-white text-base mb-0.5">
              {team2Name}
            </p>
            <p className="text-xs text-zinc-400">Team 2</p>
          </div>
        </div>

        {/* Time */}
        <div className="border-t border-white/10 pt-3 text-center">
          <p className="text-xs font-semibold text-zinc-300">{startTime}</p>
        </div>
      </div>
    </div>
  );
}
