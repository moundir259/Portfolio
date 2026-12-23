/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Sampled from the hero artwork: navy studio, neon blue, 3D yellow, play-button red
      colors: {
        ink: "#060B18",
        panel: "#0D1630",
        line: "#223056",
        sun: "#FFD400",
        neon: "#2BB8FF",
        play: "#F0322B",
        paper: "#F4F7FF",
        mist: "#AEBBDB",
      },
      fontFamily: {
        display: ["'Archivo Variable'", "Arial", "sans-serif"],
        body: ["Manrope", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
