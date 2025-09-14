/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      fontFamily: {
        sans: ["Lexend Deca", "sans-serif"],
        serif: ["Big Shoulders", "serif"],
      },
      colors: {
        transparentWhite: "#F2F2F2",
        Gold: "#E28525",
        darkCyan: "#016972",
        darkGreen: "#00403F",
      },
    },
  },
  plugins: [],
};

