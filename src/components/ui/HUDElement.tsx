import React from "react";

interface HUDElementProps {
  label: string;
  value: string | number;
  status?: "active" | "inactive" | "warning" | "critical";
  icon?: React.ReactNode;
}

export function HUDElement({
  label,
  value,
  status = "active",
  icon,
}: HUDElementProps) {
  const statusStyles = {
    active: "text-[#00d94f] border-[#00d94f]/30",
    inactive: "text-zinc-500 border-zinc-500/30",
    warning: "text-[#ffa500] border-[#ffa500]/30",
    critical: "text-[#ff3a21] border-[#ff3a21]/30",
  };

  return (
    <div
      className={`rounded-lg border px-3 py-2 font-mono text-sm ${statusStyles[status]}`}
    >
      <div className="flex items-center gap-1">
        {icon && <span className="text-xs">{icon}</span>}
        <span className="uppercase tracking-[0.12em] opacity-70">{label}</span>
      </div>
      <div className="mt-1 text-lg font-bold">{value}</div>
    </div>
  );
}
