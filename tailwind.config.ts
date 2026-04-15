import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#D85A30",
          50: "#FBEFEA",
          100: "#F7DBCF",
          200: "#EEB49F",
          300: "#E58D6F",
          400: "#DD6F4D",
          500: "#D85A30",
          600: "#B44824",
          700: "#8A361B",
          800: "#612513",
          900: "#38150A",
        },
        charcoal: "#2C2C2A",
        cream: "#FAF7F2",
        sand: "#F1EFE8",
        placeholder: "#E8DDD3",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      letterSpacing: {
        wider: "0.08em",
      },
    },
  },
  plugins: [],
};

export default config;
