import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        syne: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "DM Mono", "monospace"],
      },
      colors: {
        leaf: "#2d6a47",
        "leaf-light": "#c8e8d4",
        paper: "#f7f4ee",
        paper2: "#efece4",
        paper3: "#e5e1d6",
        ink: "#0e0e10",
        muted: "#8a8577",
        gold: "#b8860b",
        "gold-light": "#f0dea0",
      },
    },
  },
  plugins: [],
} satisfies Config;
