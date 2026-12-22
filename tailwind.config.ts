import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#10243A", 950: "#0B1A2B", 800: "#16314D" },
        royal: { DEFAULT: "#174A78", 400: "#3A78AE" },
        gold: { DEFAULT: "#C6A15B", 300: "#DCC08B", 700: "#A07F3E" },
        mist: "#F4F6F8",
        ink: "#1B2A3B",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.035em" },
      boxShadow: {
        lift: "0 1px 2px rgba(16,36,58,.06), 0 12px 32px -12px rgba(16,36,58,.25)",
        gold: "0 10px 30px -10px rgba(198,161,91,.55)",
      },
      keyframes: {
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" },
        },
        dash: { to: { strokeDashoffset: "-200" } },
      },
      animation: {
        drift: "drift 14s ease-in-out infinite",
        dash: "dash 14s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
