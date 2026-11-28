import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2B2B33",
        paper: "#F6F3EC",
        forest: "#2E7D4F",
        highlight: "#FFD84A",
        pink: "#E85C8D",
        // cobalt and paint removed
      },
      fontFamily: {
        display: ["var(--font-display)", "cursive"],
        handwritten: ["'Comic Sans MS'", "cursive"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
