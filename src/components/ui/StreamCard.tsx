import React from "react";
import Image from "next/image";

interface StreamCardProps {
  streamerId: string;
  streamerName: string;
  streamerAvatar: string;
  gameTitle: string;
  viewerCount: number;
  platform: "twitch" | "youtube" | "kick";
  thumbnail: string;
  isLive: boolean;
}

export function StreamCard({
  streamerId,
  streamerName,
  streamerAvatar,
  gameTitle,
  viewerCount,
  platform,
  thumbnail,
  isLive,
}: StreamCardProps) {
  const platformColors = {
    twitch: "from-purple-600/80 to-purple-900/40",
    youtube: "from-red-600/80 to-red-900/40",
    kick: "from-cyan-600/80 to-cyan-900/40",
  };

  const platformBadgeColors = {
    twitch: "bg-purple-600 text-white",
    youtube: "bg-red-600 text-white",
    kick: "bg-cyan-600 text-black",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/50 transition-all duration-300 hover:border-[#ff3a21]/50 hover:shadow-[0_0_30px_rgba(255,58,33,0.25)]">
      {/* Thumbnail */}
      <div className="relative h-40 w-full overflow-hidden bg-zinc-900">
        <Image
          src={thumbnail}
          alt={gameTitle}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Overlay gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${platformColors[platform]}`}
        />

        {/* Live badge */}
        {isLive && (
          <div className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full bg-red-600/90 px-3 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-xs font-bold text-white">AO VIVO</span>
          </div>
        )}

        {/* Platform badge */}
        <div
          className={`absolute left-2 top-2 rounded px-2 py-1 text-xs font-bold uppercase tracking-wide ${platformBadgeColors[platform]}`}
        >
          {platform}
        </div>

        {/* Viewer count overlay */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-lg bg-black/60 px-2.5 py-1 backdrop-blur-sm">
          <div className="h-1.5 w-1.5 rounded-full bg-[#00d94f]" />
          <span className="text-xs font-semibold text-white">
            {viewerCount > 1000
              ? `${(viewerCount / 1000).toFixed(1)}K`
              : viewerCount}{" "}
            assistindo
          </span>
        </div>
      </div>

      {/* Info section */}
      <div className="p-4">
        {/* Streamer info */}
        <div className="mb-3 flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/15 flex-shrink-0">
            <Image
              src={streamerAvatar}
              alt={streamerName}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {streamerName}
            </p>
            <p className="text-xs text-zinc-400">Counter-Strike 2</p>
          </div>
        </div>

        {/* Game title */}
        <p className="mb-3 line-clamp-2 text-sm text-zinc-300">{gameTitle}</p>

        {/* Action button */}
        <a
          href={`https://${platform}.tv/${streamerId}`}
          target="_blank"
          rel="noreferrer"
          className="inline-block w-full rounded-lg border border-[#ff3a21]/50 bg-[#ff3a21]/20 px-3 py-2 text-center text-sm font-bold text-[#ff7a61] transition-all duration-250 hover:bg-[#ff3a21]/30 hover:border-[#ff3a21]"
        >
          Assistir Agora
        </a>
      </div>
    </div>
  );
}
