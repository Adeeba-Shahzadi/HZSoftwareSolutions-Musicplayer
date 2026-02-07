/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "sp-green": "#1DB954", // The iconic Spotify green
        "sp-black": "#121212", // Main background
        "sp-gray": "#181818", // Card background
        "sp-light-gray": "#282828", // Hover state color
      },
    },
  },
  plugins: [],
};
