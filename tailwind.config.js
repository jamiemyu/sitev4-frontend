const colors = require('tailwindcss/colors')

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,tsx}", "./src/**/**/*.{html,tsx}"],
  theme: {
    extend: {},
    colors: {
      'burnt-orange': '#DD7230',
      'blue': '#488286',
      'green': '#A7E8BD',
      'purple': {
        'light': '#DBCBD8',
        'dark': '#3A2C32',
      },
    },
  },
  plugins: [],
}

