import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "font-display font-bold tracking-wide transition-all duration-250 flex items-center gap-2 rounded-lg border outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black";

  const variants = {
    primary:
      "bg-[#ff3a21] border-[#ff3a21] text-black hover:bg-[#ff7a61] hover:border-[#ff7a61] focus:ring-[#ff3a21]",
    secondary:
      "bg-[#1a1a1a] border-white/20 text-white hover:border-white/40 hover:bg-white/10 focus:ring-white/40",
    ghost:
      "bg-transparent border-white/20 text-white hover:border-white/40 hover:bg-white/5 focus:ring-white/40",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
