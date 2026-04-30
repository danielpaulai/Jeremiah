import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "ui-serif", "Georgia"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#f7f7f9",
          100: "#e9e9ee",
          200: "#c8c8d1",
          300: "#a4a4b1",
          400: "#7a7a89",
          500: "#3a3a47",
          600: "#2a2a35",
          700: "#1f1f27",
          800: "#15151b",
          900: "#0d0d11",
          950: "#08080a",
        },
        ember: {
          50: "#fff5ed",
          100: "#ffe5d0",
          200: "#ffc59c",
          300: "#ff9b5c",
          400: "#ff7028",
          500: "#ff4d0a",
          600: "#eb3500",
          700: "#c12700",
          800: "#971f00",
          900: "#7a1d05",
        },
        signal: {
          400: "#9af443",
          500: "#7ee23a",
        },
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
      boxShadow: {
        ember: "0 0 0 1px rgba(255,77,10,0.3), 0 0 40px -10px rgba(255,77,10,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
