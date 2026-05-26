/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E', // Deep Teal
          light: '#14B8A6',
          dark: '#0D9488',
        },
        secondary: {
          DEFAULT: '#D4AF37', // Gold
          light: '#FCD34D',
        },
        accent: '#F59E0B',
        background: '#FAFAFA',
        charcoal: '#1E293B',
        slate: '#475569',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(rgba(15, 118, 110, 0.8), rgba(15, 118, 110, 0.8)), url('https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2560')",
      }
    },
  },
  plugins: [],
}
