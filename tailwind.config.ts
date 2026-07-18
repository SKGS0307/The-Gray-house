import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        surface: "#181818",
        panel: "#1f1f1f",
        gold: "#D4A373",
        "gold-soft": "#E4C29B",
        cream: "#F8F5F2",
        grey: "#BDBDBD",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        accent: ["var(--font-cormorant)", "serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
      },
      backgroundImage: {
        "dark-gold":
          "linear-gradient(135deg, #111111 0%, #2a1c12 55%, #D4A373 160%)",
        "gold-line":
          "linear-gradient(90deg, transparent, #D4A373, transparent)",
      },
      boxShadow: {
        float: "0 30px 60px -20px rgba(0,0,0,0.7)",
        glow: "0 0 40px -10px rgba(212,163,115,0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(0) scaleX(1)" },
          "50%": { opacity: "0.7" },
          "100%": { opacity: "0", transform: "translateY(-40px) scaleX(1.6)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease forwards",
        "slow-zoom": "slow-zoom 18s ease-in-out infinite alternate",
        steam: "steam 3s ease-in-out infinite",
        shimmer: "shimmer 1.8s infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
