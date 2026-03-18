import React from "react";

interface RadarMapProps {
  players?: Array<{
    id: string;
    name: string;
    x: number;
    y: number;
    team: "ct" | "t";
  }>;
  size?: "sm" | "md" | "lg";
}

/**
 * Radar estilo CS2
 * Pequeno mapa radar com posições de jogadores
 */
export function RadarMap({ players = [], size = "md" }: RadarMapProps) {
  const sizeMap = {
    sm: "w-24 h-24",
    md: "w-32 h-32",
    lg: "w-40 h-40",
  };

  return (
    <div
      className={`${sizeMap[size]} relative rounded-lg border-2 border-[#00d94f] bg-black/60 p-2`}
    >
      {/* Grid background */}
      <svg className="absolute inset-0 h-full w-full opacity-20">
        <defs>
          <pattern
            id="grid"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="#00d94f"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Players */}
      {players.map((player) => (
        <div
          key={player.id}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: `${(player.x / 100) * 100}%`,
            top: `${(player.y / 100) * 100}%`,
            backgroundColor: player.team === "ct" ? "#00bfff" : "#ff3a21",
            boxShadow: `0 0 8px ${player.team === "ct" ? "#00bfff" : "#ff3a21"}`,
          }}
          title={player.name}
        />
      ))}

      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-white/50 rounded-full" />

      {/* Labels */}
      <span className="absolute bottom-1 left-1 text-[8px] uppercase tracking-[0.1em] text-[#00d94f] opacity-50">
        Radar
      </span>
    </div>
  );
}
