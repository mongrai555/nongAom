import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        thai: {
          red: '#D2001C',
          orange: '#FF6B35',
          blue: '#0077BE',
          white: '#FFFFFF',
        }
      }
    },
  },
  plugins: [forms],
}