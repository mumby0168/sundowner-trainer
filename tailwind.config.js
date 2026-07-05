/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dusk-over-water identity
        dusk: {
          950: "#0b1220", // deepest night sky
          900: "#111a2e",
          800: "#18243d",
          700: "#22314f",
          600: "#334155",
        },
        sun: {
          400: "#ffb347", // sundown amber
          500: "#ff9d3c",
          600: "#f97316", // coral-orange horizon
        },
        // Discipline hues
        water: "#38bdf8", // swim
        road: "#a78bfa",  // bike
        trail: "#4ade80", // run
        brick: "#fb7185", // brick / race
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
