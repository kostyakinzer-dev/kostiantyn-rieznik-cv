/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b5a7d',
          dark: '#2d4560',
          light: '#4a6b8f',
        }
      }
    },
  },
  plugins: [],
}
