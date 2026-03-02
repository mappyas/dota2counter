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
        dota: {
          bg: "#0e1217",
          surface: "#1a2130",
          border: "#2d3a4a",
          accent: "#e8a838",
          text: "#c8d6e5",
          muted: "#7a8fa6",
        },
      },
    },
  },
  plugins: [],
};

export default config;
