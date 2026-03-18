import React from "react";
import Image from "next/image";

interface PlayerCardProps {
  rank: number;
  playerName: string;
  avatar: string;
  rating: number;
  kills: number;
  points: number;
  matches: number;
  team?: string;
}

export function PlayerCard({
  rank,
  playerName,
  avatar,
  rating,
  kills,
  points,
  matches,
  team,
}: PlayerCardProps) {
  const getRankColor = (r: number) => {
    if (r <= 3) return "from-yellow-500 to-orange-500";
    if (r <= 10) return "from-blue-500 to-cyan-500";
    return "from-purple-500 to-pink-500";
  };

  const getRankBadge = (r: number) => {
    if (r === 1) return "🥇";
    if (r === 2) return "🥈";
    if (r === 3) return "🥉";
    return `#${r}`;
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-4 transition-all duration-300 hover:border-[#ff3a21]/50 hover:shadow-[0_0_30px_rgba(255,58,33,0.25)]">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          {/* Rank badge */}
          <div
            className={`bg-gradient-to-br ${getRankColor(rank)} flex h-10 w-10 items-center justify-center rounded-lg font-display font-bold text-white text-sm flex-shrink-0`}
          >
            {getRankBadge(rank)}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-white text-sm md:text-base">
              {playerName}
            </p>
            {team && <p className="text-xs text-zinc-400 truncate">{team}</p>}
          </div>
        </div>

        {/* Avatar */}
        <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-white/15">
          <Image src={avatar} alt={playerName} fill className="object-cover" />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-black/60 px-2 py-2 text-center">
          <p className="text-xs text-zinc-400">Rating</p>
          <p className="font-display font-bold text-[#ff3a21] text-sm">
            {rating.toFixed(2)}
          </p>
        </div>
        <div className="rounded-lg bg-black/60 px-2 py-2 text-center">
          <p className="text-xs text-zinc-400">Kills</p>
          <p className="font-display font-bold text-[#00d94f] text-sm">
            {kills}
          </p>
        </div>
        <div className="rounded-lg bg-black/60 px-2 py-2 text-center">
          <p className="text-xs text-zinc-400">Pontos</p>
          <p className="font-display font-bold text-cyan-400 text-sm">
            {points.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Matches info */}
      <div className="mt-3 border-t border-white/10 pt-3 text-center">
        <p className="text-xs text-zinc-400">{matches} partidas disputadas</p>
      </div>
    </div>
  );
}
