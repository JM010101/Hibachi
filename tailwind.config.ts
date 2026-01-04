import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          red: "#DC2626",
          orange: "#EA580C",
          yellow: "#FCD34D",
          gold: "#D97706",
        },
        dark: "#0A0A0A",
      },
      backgroundColor: {
        dark: "#0A0A0A",
      },
    },
  },
  plugins: [],
};
export default config;

