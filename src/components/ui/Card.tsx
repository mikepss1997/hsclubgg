import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
  hover?: boolean;
}

export function Card({
  children,
  className = "",
  accent = false,
  hover = true,
}: CardProps) {
  const baseStyles =
    "rounded-2xl border backdrop-blur-sm transition-all duration-250";
  const accentStyles = accent
    ? "border-[#ff3a21]/35 bg-[#130707]/80 shadow-[0_0_20px_rgba(255,58,33,0.15)]"
    : "border-white/10 bg-black/40 shadow-[0_0_30px_rgba(0,0,0,0.3)]";
  const hoverStyles = hover
    ? "hover:border-[#ff3a21]/50 hover:shadow-[0_0_30px_rgba(255,58,33,0.25)]"
    : "";

  return (
    <div
      className={`${baseStyles} ${accentStyles} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
