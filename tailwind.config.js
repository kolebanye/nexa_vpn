/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Decorative display font (replaces the original Zentry face)
        grotesk: ["Space Grotesk", "sans-serif"],
        general: ["Manrope", "sans-serif"],
        "circular-web": ["Manrope", "sans-serif"],
        "robert-medium": ["Inter", "sans-serif"],
        "robert-regular": ["Inter", "sans-serif"],
      },
      colors: {
        // Nexa VPN design system
        background: {
          DEFAULT: "#f7f5ff",
          secondary: "#ece8ff",
        },
        surface: {
          DEFAULT: "#ffffff",
          dark: "#17131f",
        },
        primary: {
          DEFAULT: "#6c4dff",
          light: "#9d8cff",
          dark: "#4e32d8",
        },
        accent: {
          pink: "#db77ff",
          blue: "#5a8cff",
        },
        ink: {
          DEFAULT: "#19151f",
          soft: "#4f495b",
          light: "#ffffff",
        },
        state: {
          success: "#36c978",
          warning: "#ffaf45",
          danger: "#ff5f76",
        },
        // Compatibility aliases so legacy utility names keep resolving
        blue: {
          50: "#f8f6ff",
          75: "#ece8ff",
          100: "#19151f",
          200: "#17131f",
          300: "#5a8cff",
        },
        violet: {
          50: "#ece8ff",
          300: "#6c4dff",
        },
        yellow: {
          100: "#9d8cff",
          300: "#db77ff",
        },
      },
      boxShadow: {
        glow: "0 20px 60px -18px rgba(108, 77, 255, 0.55)",
        "glow-sm": "0 10px 30px -12px rgba(108, 77, 255, 0.45)",
      },
    },
  },
  plugins: [],
};
