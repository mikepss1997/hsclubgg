/**
 * Design Tokens - HS Club
 * Basado na paleta do logo e estética CS2 minimalista
 */

export const colors = {
  // Primário (baseado no logo)
  primary: "#ff3a21",
  primaryLight: "#ff7a61",
  primaryDark: "#cc2e1a",

  // Paleta neutra
  background: "#050505",
  surface: "#0f0f0f",
  surfaceEmphasis: "#1a1a1a",
  border: "#2a2a2a",
  text: "#f5f5f5",
  textSecondary: "#a0a0a0",
  textTertiary: "#606060",

  // Status
  success: "#00d94f",
  warning: "#ffa500",
  error: "#ff3a21",
  info: "#00bfff",

  // Efeitos
  glow: "rgba(255, 58, 33, 0.3)",
  glowStrong: "rgba(255, 58, 33, 0.5)",
};

export const spacing = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "2.5rem",
  "3xl": "3rem",
};

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
};

export const fonts = {
  display: "Orbitron, sans-serif",
  body: "Geist, sans-serif",
  mono: "Geist Mono, monospace",
};

export const transitions = {
  fast: "150ms ease",
  normal: "250ms ease",
  slow: "350ms ease",
};

export const shadows = {
  sm: "0 2px 8px rgba(0, 0, 0, 0.4)",
  md: "0 8px 24px rgba(0, 0, 0, 0.5)",
  lg: "0 16px 48px rgba(0, 0, 0, 0.6)",
  accent: "0 0 20px rgba(255, 58, 33, 0.3)",
  accentStrong: "0 0 40px rgba(255, 58, 33, 0.5)",
};
