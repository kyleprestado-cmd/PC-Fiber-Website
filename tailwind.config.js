/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: "#50A7A0", // Primary: Fiber/Trust
          red: "#E74C3C", // Accents: CTAs
          sky: "#8ED6E1", // Secondary: Highlights
          navy: "#1B2B3A", // Deep Navy: Headings/Premium
          light: "#F5F7F9", // Backgrounds
          gray: "#7A8C99", // Mid Gray: Text
          white: "#FFFFFF", // Clean White
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        // The new gradient option you requested
        "teal-gradient": "linear-gradient(135deg, #50A7A0 0%, #8ED6E1 100%)",
      },
    },
  },
  plugins: [],
};
