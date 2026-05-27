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
        navy: {
          DEFAULT: "#1A2B4A",
          light: "#243659",
          dark: "#111D30",
        },
        brand: {
          blue: "#2563EB",
          "blue-light": "#3B82F6",
          orange: "#F6A020",
          "orange-light": "#FBBB50",
        },
        surface: {
          DEFAULT: "#F0F4FA",
          dark: "#E2E9F5",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 8vw, 7rem)", { lineHeight: "1.05", fontWeight: "800" }],
        "display-lg": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.1", fontWeight: "700" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.15", fontWeight: "700" }],
      },
      spacing: {
        "section": "5rem",
        "section-sm": "3rem",
      },
      borderRadius: {
        "card": "12px",
        "btn": "8px",
      },
      boxShadow: {
        "card": "0 4px 24px rgba(26, 43, 74, 0.08)",
        "card-hover": "0 8px 40px rgba(26, 43, 74, 0.16)",
        "navbar": "0 2px 20px rgba(26, 43, 74, 0.12)",
      },
      backgroundImage: {
        "gradient-navy": "linear-gradient(135deg, #1A2B4A 0%, #243659 100%)",
        "gradient-hero": "linear-gradient(to bottom, rgba(17,29,48,0.3) 0%, rgba(17,29,48,0.75) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
