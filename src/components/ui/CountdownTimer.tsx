"use client";

import React, { useEffect, useState } from "react";

interface CountdownTimerProps {
  seconds: number;
  onComplete?: () => void;
  label?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Bomb Timer / Countdown estilo CS2
 * Simula um timer de bomba/partida com visual futurístico
 */
export function CountdownTimer({
  seconds: initialSeconds,
  onComplete,
  label = "TIMER",
  size = "md",
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    if (remaining <= 0) {
      onComplete?.();
      return;
    }

    const timer = setInterval(() => {
      setRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [remaining, onComplete]);

  const isWarning = remaining < 10;
  const isCritical = remaining < 3;

  const sizeMap = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-5xl",
  };

  return (
    <div
      className={`rounded-lg border-2 px-6 py-3 font-mono font-bold tracking-wider ${
        isCritical
          ? "border-[#ff3a21] text-[#ff3a21] shadow-[0_0_20px_rgba(255,58,33,0.5)]"
          : isWarning
            ? "border-[#ffa500] text-[#ffa500] shadow-[0_0_20px_rgba(255,165,0,0.3)]"
            : "border-[#00d94f] text-[#00d94f]"
      }`}
    >
      <div className="text-xs uppercase tracking-[0.2em] opacity-70">
        {label}
      </div>
      <div className={sizeMap[size]}>
        {String(Math.floor(remaining / 60)).padStart(2, "0")}:
        {String(remaining % 60).padStart(2, "0")}
      </div>
    </div>
  );
}
