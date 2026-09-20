import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — DomainMarket-inspired green + navy.
        brand: {
          DEFAULT: "#16a34a",
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        navy: {
          DEFAULT: "#0f1d3d",
          50: "#f1f4f9",
          100: "#dde3ed",
          200: "#bcc6d9",
          300: "#8b9bb8",
          400: "#5b6f8f",
          500: "#3a4d6e",
          600: "#1e3a5f",
          700: "#0f1d3d",
          800: "#0a1530",
          900: "#060e21",
        },
        // Surfaces — soft warm white body bg, pure white cards.
        surface: "#ffffff",
        page: "#fafaf7",
        border: "#e5e7eb",
        muted: "#6b7280",
        // Accent — boosted events, attention.
        accent: {
          DEFAULT: "#f59e0b",
          50: "#fffbeb",
          100: "#fef3c7",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
        danger: "#dc2626",
      },
      fontFamily: {
        // Inter — clean geometric sans, large size family, optical sizing.
        // Crisp at display sizes, neutral but warm. Replaces DM Sans.
        display: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        // Atkinson Hyperlegible — Braille Institute, low-vision friendly.
        body: ["Atkinson Hyperlegible", "system-ui", "sans-serif"],
      },
      fontSize: {
        base: ["1.125rem", { lineHeight: "1.7rem" }],
        lg: ["1.25rem", { lineHeight: "1.85rem" }],
        xl: ["1.5rem", { lineHeight: "2rem" }],
        "2xl": ["1.875rem", { lineHeight: "2.4rem" }],
        "3xl": ["2.25rem", { lineHeight: "2.75rem" }],
        "4xl": ["3rem", { lineHeight: "3.5rem" }],
        "5xl": ["3.75rem", { lineHeight: "4.25rem" }],
      },
      spacing: {
        touch: "3rem",
        "touch-lg": "3.5rem",
      },
      borderRadius: {
        // Soft, modern — DomainMarket-style. Default 0.5rem (8px).
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        // Soft modern shadows. Replaces hard "yp" shadow.
        soft: "0 1px 3px 0 rgba(15, 29, 61, 0.06), 0 1px 2px 0 rgba(15, 29, 61, 0.04)",
        card: "0 2px 4px 0 rgba(15, 29, 61, 0.04), 0 4px 12px 0 rgba(15, 29, 61, 0.06)",
        lift: "0 4px 8px 0 rgba(15, 29, 61, 0.08), 0 8px 24px 0 rgba(15, 29, 61, 0.10)",
      },
    },
  },
  plugins: [],
};
export default config;
