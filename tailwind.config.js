/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Onest', 'sans-serif'],
        display: ['Satoshi', 'sans-serif'],
        mono: ['Fragment Mono', 'monospace'],
        accent: ['Instrument Serif', 'serif'],
      },
    },
  },
  plugins: [],
}