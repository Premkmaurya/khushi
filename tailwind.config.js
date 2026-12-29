/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        serif: ['"Bebas Neue"', 'sans-serif'],
        script: ['"Corinthia"', 'cursive'],
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
        condensed: ['"Josefin Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#fcfaf7',
        stone: '#ece8e6',
        peach: '#f7d9c6',
        peachLight: '#fbe7da',
        ink: '#171717',
        inkMuted: '#5c5156',
        charcoal: '#12161c',
        vermilion: '#b3121d',
        terracotta: '#b8460f',
        marigold: '#f39419',
        gold: '#c99a49',
      },
    },
  },
  plugins: [],
};
