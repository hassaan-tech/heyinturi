import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: "#3d9999",
          tealDark: "#2e9e9e",
          tealLight: "#5dcccc",
          red: "#e63946",
          redLight: "#ff4d4d",
        },
        ink: "#0a0a0a",
        muted: "#4b5563",
        surface: "#f9f9f9",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Arial",
          "Helvetica",
          "sans-serif",
        ],
        display: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Arial",
          "Helvetica",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl2: "20px",
        pill: "100px",
      },
      maxWidth: {
        container: "1280px",
      },
      boxShadow: {
        card: "0px 4px 12px 0px rgba(0,0,0,0.06)",
        cta: "0px 16px 24px -5px rgba(0,0,0,0.1), 0px 6px 10px -6px rgba(0,0,0,0.1)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #2e9e9e 0%, #ff4d4d 113%)",
        "brand-gradient-vert": "linear-gradient(127deg, #3d9999 16.7%, #0e7272 110%)",
        "platinum-gradient": "linear-gradient(101deg, #014a4a 16.7%, #3d9999 110%)",
        "logo-gradient": "linear-gradient(90deg, #5dcccc 0%, #ff4d4d 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
