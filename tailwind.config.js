module.exports = {
  purge: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1024px',
      '2xl': '1024px',
    },
    extend: {},
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
