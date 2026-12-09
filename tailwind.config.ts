import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090D18",
        panel: "#111827",
        violet: "#8B7CFF",
        mint: "#61E6C2"
      },
      boxShadow: {
        glow: "0 0 80px rgba(139,124,255,.18)"
      }
    }
  },
  plugins: []
};

export default config;