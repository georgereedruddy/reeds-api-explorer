/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        spoton: {
          blue: '#0047BB',
          dark: '#001F5B',
          light: '#E8F0FE',
        },
      },
    },
  },
  plugins: [],
}

