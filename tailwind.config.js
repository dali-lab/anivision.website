/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: '#eae6e1',
        charcoal: '#2c2c2c',
        'charcoal-dark': '#3a3a3a',
      },
      fontFamily: {
        display: ['halyard-micro-variable', 'halyard-micro', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
