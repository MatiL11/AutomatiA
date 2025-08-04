/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Satoshi-Variable', 'Satoshi-Regular', 'system-ui', 'sans-serif'],
        'satoshi': ['Satoshi-Variable', 'Satoshi-Regular'],
      },
      fontWeight: {
        'light': '300',
        'normal': '400', 
        'medium': '500',
        'bold': '700',
        'black': '900',
      }
    },
  },
  plugins: [],
}