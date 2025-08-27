/** @type {import('tailwindcss').Config} */

const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        fuenteSC: ["FuenteSC", "Gill Sans MT Bold"],
      },
      colors: {
        "azul-california": "#19589e",
        "verde-california": "#009982",
        "naranja-california": "#b67f5b",
        "azulcielo-california": "#a6d1da",
        "verdeAqua-california": "#1a889f",
      },
    },
    screen: {
      sm: "640px",
    },
  },
  plugins: [],
});
