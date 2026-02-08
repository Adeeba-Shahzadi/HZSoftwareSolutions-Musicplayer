/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "music-cyan": "#06b6d4", // Matches cyan-500
        "music-black": "#000000", // Pure black for Sidebar/PlayingView
        "music-dark": "#121212", // Gradient start for Main
        "music-card": "#181818", // Card background
        "music-hover": "#282828", // Card hover state
      },
      animation: {
        toast: "toast-in 0.3s ease-out forwards",
      },
      keyframes: {
        "toast-in": {
          "0%": { transform: "translate(-50%, 20px)", opacity: "0" },
          "100%": { transform: "translate(-50%, 0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
