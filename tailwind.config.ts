import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        navy: { DEFAULT: "#101A35", 2: "#19264A", 3: "#24345F" },
        brand: { DEFAULT: "#5368B5", text: "#3F52A3", soft: "#EEF1FA" },
        accent: { DEFAULT: "#E52535", dark: "#C21B2A" },
        bg: "#F6F7FA",
        ink: "#20283A",
        dim: "#687187",
        line: "#E2E5EE",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Segoe UI", "Roboto", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "Segoe UI", "sans-serif"],
      },
      borderRadius: { xl: "14px", "2xl": "18px" },
      keyframes: { rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } } },
      animation: { rise: "rise .35s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
