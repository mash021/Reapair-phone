import type { Config } from "tailwindcss";

/** https://colorhunt.co/palette/091413285a48408a71b0e4cc */
const brand = {
  ink: "#091413",
  deep: "#285A48",
  DEFAULT: "#408A71",
  mint: "#B0E4CC",
  surface: "#F2F8F5",
} as const;

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(9, 20, 19, 0.06)",
        card: "0 8px 32px rgba(40, 90, 72, 0.08), 0 1px 0 rgba(255, 255, 255, 0.6) inset",
        lift: "0 16px 48px rgba(40, 90, 72, 0.12)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand,
      },
    },
  },
  plugins: [],
} satisfies Config;
