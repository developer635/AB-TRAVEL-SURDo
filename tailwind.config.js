/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0875D1',
          'blue-dark': '#065aa3',
          'blue-light': '#e8f3fc',
          green: '#43B849',
          'green-dark': '#34993a',
          'green-light': '#ecf9ed',
          navy: '#102B50',
          'navy-dark': '#0b1d36',
          bg: '#FFFFFF',
          'light-bg': '#F3F7FB',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(16, 43, 80, 0.08)',
        'soft-lg': '0 10px 30px -5px rgba(16, 43, 80, 0.12)',
        'soft-xl': '0 20px 40px -10px rgba(16, 43, 80, 0.15)',
      }
    },
  },
  plugins: [],
}
