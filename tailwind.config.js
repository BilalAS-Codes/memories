/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vintage-paper': '#fdfbf7',
        'vintage-ink': '#2c1e16',
        'wax-red': '#8b0e0e',
        'dark-wood': '#e3d5ca',
        'vintage-gold': '#a67c00',
        'soft-glow': '#4a3320',
      },
      fontFamily: {
        'handwriting': ['"Great Vibes"', 'cursive'],
        'script': ['"Dancing Script"', 'cursive'],
        'serif': ['"Playfair Display"', 'serif'],
        'garamond': ['"Cormorant Garamond"', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'paper-texture': "url('https://www.transparenttextures.com/patterns/crumpled-paper.png')",
        'scroll-texture': "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
      }
    },
  },
  plugins: [],
}
