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
        // Shared blue palette for the directory.
        brand: {
          DEFAULT: "#195c91",
          50: "#f0f7fc",
          100: "#e2effa",
          200: "#c4dcef",
          300: "#9bc2df",
          400: "#69a1c9",
          500: "#3980b4",
          600: "#195c91",
          700: "#164e7c",
          800: "#153f63",
          900: "#173452",
        },
        navy: {
          DEFAULT: "#173452",
          50: "#f4f8fc",
          100: "#e3edf6",
          200: "#c4d6e6",
          300: "#91abc1",
          400: "#66849e",
          500: "#49677f",
          600: "#38526a",
          700: "#23445f",
          800: "#173452",
          900: "#10283f",
        },
        surface: "#ffffff",
        page: "#f4f8fc",
        border: "#cbdbea",
        muted: "#526779",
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
        display: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        body: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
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
