/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
          backgroundImage: {
      'custom-gradient': 'linear-gradient(95deg, #111729 3%, #1d1b48 99.61%)',
    },
        fontFamily: {
            body: ['"Be Vietnam Pro"', 'sans-serif'],
          },
    },
  },
  plugins: [],
}

