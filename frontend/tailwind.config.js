/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff8fb',
          100: '#fdeef7',
          200: '#f7d7ef',
          300: '#efb0df',
          400: '#e37fc8',
          500: '#d04fb0',
          600: '#ab3f8d',
          700: '#7f2d67',
          800: '#5a1f48',
          900: '#381029'
        },
        accent: {
          50: '#f2fbff',
          100: '#e6f7ff',
          200: '#bfefff',
          300: '#99e6ff',
          400: '#4fd6ff',
          500: '#00b5e6',
          600: '#008fb3',
          700: '#006480',
          800: '#003d4d',
          900: '#00161a'
        },
        sunset: {
          50: '#fff8f3',
          100: '#fff0e6',
          200: '#ffd8b8',
          300: '#ffc289',
          400: '#ff9f53',
          500: '#ff7a1f',
          600: '#e65f08',
          700: '#b94706',
          800: '#7f2f04',
          900: '#4c1802'
        },
        lavender: {
          50: '#fbf8ff',
          100: '#f6f0ff',
          200: '#e9dbff',
          300: '#d5bfff',
          400: '#b894ff',
          500: '#8b5cff',
          600: '#6f42d6',
          700: '#4f2ea3',
          800: '#321e72',
          900: '#1b1140'
        },
        jade: {
          50: '#f6fffb',
          100: '#ecfff6',
          200: '#c7fee6',
          300: '#95f1cd',
          400: '#5fd1a8',
          500: '#2bb07f',
          600: '#1a8a64',
          700: '#116146',
          800: '#0a3e33',
          900: '#04241b'
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui'],
      }
    },
  },
  plugins: [],
}
