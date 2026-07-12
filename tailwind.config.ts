import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--cream)",
        ink: {
          DEFAULT: "var(--ink)",
          deep: "var(--ink-deep)",
        },
        amber: {
          DEFAULT: "var(--amber)",
          hover: "var(--amber-hover)",
          soft: "var(--amber-soft)",
        },
        slate: {
          50: "var(--slate-50)",
          100: "var(--slate-100)",
          200: "var(--slate-200)",
          300: "var(--slate-300)",
          400: "var(--slate-400)",
          500: "var(--slate-500)",
          600: "var(--slate-600)",
          700: "var(--slate-700)",
          900: "var(--slate-900)",
        },
        muted: "var(--muted)",
        hairline: "var(--border)",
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
