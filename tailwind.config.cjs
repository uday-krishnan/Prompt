/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // support high contrast / dark mode class toggle
  theme: {
    extend: {
      colors: {
        hc: {
          bg: '#000000',
          card: '#121212',
          border: '#ffffff',
          text: '#ffffff',
          accent: '#ffff00', // high contrast yellow
          alert: '#ff3333',
        }
      },
      minHeight: {
        'button': '60px',
      }
    },
  },
  plugins: [],
}
