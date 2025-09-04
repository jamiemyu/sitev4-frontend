const colors = require('tailwindcss/colors')

/** @type {import('tailwindcss').Config} */
export default {
  // TODO - Implement dark mode support.
  darkMode: 'false',
  content: ["./src/*.{html}", "./src/**/*.{html,tsx}", "./src/**/**/*.{html,tsx}"],
  theme: {
    extend: {},
    colors: {
      'burnt-orange': '#DD7230',
      'blue': '#488286',
      'green': '#A7E8BD',
      'purple': {
        100: '#D5C3D2',
        200: '#DBCBD8',
        300: '#B493AE',
        500: '#60435B',
      },
      'raisin': {
        'light': '#D5C3D2',
        'medium': '#513E45',
        'dark': '#3A2C32',
      }
    },
  },
  plugins: [],
}

