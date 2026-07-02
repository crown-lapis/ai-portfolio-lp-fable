import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mist: "#F8FCFF",
        frost: "#EAF7FF",
        aqua: {
          100: "#D9F0FF",
          200: "#BFE5FF",
          300: "#8CCBFF",
          500: "#5EA9E8",
          700: "#3D7CC2",
        },
        lavender: "#EDEBFF",
        ink: "#2B3A4A",
        "ink-soft": "#5A6B7D",
      },
      fontFamily: {
        sans: ["var(--font-zen-kaku)", "sans-serif"],
        display: ["var(--font-shippori)", "serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(94, 169, 232, 0.12)",
        "glass-hover": "0 12px 40px rgba(94, 169, 232, 0.2)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
