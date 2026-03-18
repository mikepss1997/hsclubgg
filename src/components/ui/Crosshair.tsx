import React from "react";

interface CrosshairProps {
  size?: "sm" | "md" | "lg";
  active?: boolean;
  className?: string;
}

/**
 * Crosshair / Mira estilo CS2
 * Renderiza uma mira elegante para elementos interativos
 */
export function Crosshair({
  size = "md",
  active = false,
  className = "",
}: CrosshairProps) {
  const sizeMap = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <div className={`${sizeMap[size]} relative ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className={`h-full w-full ${active ? "text-[#ff3a21]" : "text-zinc-400"}`}
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      >
        {/* Horizontal line */}
        <line x1="4" y1="16" x2="28" y2="16" />
        {/* Vertical line */}
        <line x1="16" y1="4" x2="16" y2="28" />
        {/* Center dot */}
        <circle cx="16" cy="16" r="2" />
        {/* Corners */}
        <line x1="8" y1="8" x2="8" y2="12" />
        <line x1="8" y1="8" x2="12" y2="8" />
        <line x1="24" y1="8" x2="20" y2="8" />
        <line x1="24" y1="8" x2="24" y2="12" />
        <line x1="8" y1="24" x2="8" y2="20" />
        <line x1="8" y1="24" x2="12" y2="24" />
        <line x1="24" y1="24" x2="20" y2="24" />
        <line x1="24" y1="24" x2="24" y2="20" />
      </svg>
    </div>
  );
}
