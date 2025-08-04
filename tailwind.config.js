// const daisyui = require("daisyui");

module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
    'spin-slow': 'spin 1.5s linear infinite',
      },
    },
  },
plugins: [require("daisyui")],
};