import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // rgb(var(--x-rgb) / <alpha-value>) so opacity modifiers (text-cream/70,
      // bg-ink/85, from-ink/40 …) actually generate CSS. With a bare hex var
      // Tailwind emits nothing for the modified class and the element falls
      // back to its inherited colour.
      colors: {
        cream: "rgb(var(--cream-rgb) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--ink-rgb) / <alpha-value>)",
          deep: "rgb(var(--ink-deep-rgb) / <alpha-value>)",
        },
        amber: {
          DEFAULT: "rgb(var(--amber-rgb) / <alpha-value>)",
          hover: "rgb(var(--amber-hover-rgb) / <alpha-value>)",
          soft: "rgb(var(--amber-soft-rgb) / <alpha-value>)",
        },
        slate: {
          50: "rgb(var(--slate-50-rgb) / <alpha-value>)",
          100: "rgb(var(--slate-100-rgb) / <alpha-value>)",
          200: "rgb(var(--slate-200-rgb) / <alpha-value>)",
          300: "rgb(var(--slate-300-rgb) / <alpha-value>)",
          400: "rgb(var(--slate-400-rgb) / <alpha-value>)",
          500: "rgb(var(--slate-500-rgb) / <alpha-value>)",
          600: "rgb(var(--slate-600-rgb) / <alpha-value>)",
          700: "rgb(var(--slate-700-rgb) / <alpha-value>)",
          900: "rgb(var(--slate-900-rgb) / <alpha-value>)",
        },
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        hairline: "rgb(var(--border-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      // Safety net: any bare `ring`/`ring-offset` defaults to amber, never blue.
      ringColor: {
        DEFAULT: "#EFA23D",
      },
      ringOffsetColor: {
        DEFAULT: "var(--cream)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(38,42,52,0.04), 0 8px 24px -12px rgba(38,42,52,0.12)",
        raised: "0 2px 4px rgba(38,42,52,0.05), 0 18px 48px -18px rgba(38,42,52,0.22)",
        glow: "0 0 0 1px rgba(239,162,61,0.18), 0 20px 60px -20px rgba(239,162,61,0.45)",
        card: "0 10px 40px -12px rgba(38,42,52,0.18)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "aurora-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(3%,-4%,0) scale(1.08)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration,40s) linear infinite",
        "aurora-drift": "aurora-drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
