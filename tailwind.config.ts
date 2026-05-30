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
        leaf: "#3a8c5c",
        "leaf-light": "#1a3328",
        paper: "#141416",
        paper2: "#1a1c1e",
        paper3: "#222428",
        ink: "#e8e4dc",
        muted: "#7a7870",
        gold: "#c9960d",
        "gold-light": "#2a2010",
      },
    },
  },
  plugins: [],
} satisfies Config;
