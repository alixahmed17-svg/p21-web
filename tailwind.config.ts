import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1B1611",
        parchment: "#EFE6D0",
        terracotta: {
          DEFAULT: "#B1502E",
          dark: "#7C3620",
          light: "#D97A52",
        },
        indigo: {
          DEFAULT: "#1E3A5F",
          dark: "#122437",
          light: "#3A5D8A",
        },
        gold: {
          DEFAULT: "#C89B3C",
          light: "#E4C878",
        },
        flag: {
          DEFAULT: "#0B6E4F",
          dark: "#06442F",
          light: "#3F9E77",
        },
      },
      fontFamily: {
        display: ["var(--font-newsreader)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      backgroundImage: {
        "jaali": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M20 0 L40 20 L20 40 L0 20 Z' fill='none' stroke='%23E4C878' stroke-opacity='0.25' stroke-width='1'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
export default config;
