/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          dark: '#2d3a2e',
          DEFAULT: '#4a5d4e',
          light: '#6b7f6e',
        },
        beige: {
          light: '#f5f1e8',
          DEFAULT: '#e8dfd0',
          dark: '#d4c5b0',
        },
        accent: '#d4a574',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}