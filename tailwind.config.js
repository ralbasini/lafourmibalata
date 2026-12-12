/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        ink:   '#14181A',
        leaf:  '#0D6B54',
        sage:  '#86C7B4',
        mist:  '#F4F7F2',
        straw: '#E8A23A',
        broom: '#D69A55',
        'broom-deep': '#B5772F',
        sun:   '#EBC884',
        peach: '#F6E8D4',
        pale:  '#DDF0EA',
      },
      fontFamily: {
        display: ['"Bangers"', 'cursive'],
        body:    ['"Baloo 2"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
