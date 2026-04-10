import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        charcoal: "var(--text-charcoal)",
        rust: "var(--accent-rust)",
        sage: "var(--accent-sage)",
      },
      fontFamily: {
        display: ['var(--font-playfair)'],
        mono: ['var(--font-dm-mono)'],
        sans: ['var(--font-dm-mono)'], 
      }
    },
  },
  plugins: [],
};
export default config;
