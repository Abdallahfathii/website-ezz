import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#faf7f2",
          deep: "#f3ede2",
        },
        ink: "#1c1917",
        gold: {
          50: "#fdf8ef",
          100: "#faedda",
          200: "#f2d6a9",
          300: "#e9bc76",
          400: "#df9f4b",
          500: "#d4882f",
          600: "#b96c24",
          700: "#9a5221",
          800: "#7c4221",
          900: "#65371e",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
        arabic: ["var(--font-cairo)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,25,23,0.04), 0 8px 24px -12px rgba(28,25,23,0.12)",
        lift: "0 2px 4px rgba(28,25,23,0.06), 0 16px 40px -16px rgba(28,25,23,0.22)",
      },
      letterSpacing: {
        widest2: "0.35em",
      },
    },
  },
  plugins: [],
};
export default config;