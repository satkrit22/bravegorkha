import type { Config } from "tailwindcss";

// Palette taken from the Brave Gorkha logo: deep brown (kukri and hat) and forest green (lettering).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bark: { DEFAULT: "#3A1A12", 950: "#230F0A", 800: "#52291D" },
        leaf: { DEFAULT: "#0F7F3A", 300: "#7FD3A0", 700: "#0A5C2A" },
        forest: { DEFAULT: "#0A5C2A", 400: "#2E9A5A" },
        sand: "#F4F5F0",
        ink: "#2A1E1A",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.035em" },
      boxShadow: {
        lift: "0 1px 2px rgba(58,26,18,.06), 0 12px 32px -12px rgba(58,26,18,.25)",
        leaf: "0 10px 30px -10px rgba(15,127,58,.55)",
      },
      keyframes: {
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" },
        },
      },
      animation: { drift: "drift 14s ease-in-out infinite" },
    },
  },
  plugins: [],
};

export default config;
