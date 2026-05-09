/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#FAF9F6',
        'brand-text': '#2C302E',
        'brand-olive': '#4A5D4E',
        'brand-terracota': '#C89D7C',
      },
    },
  },
  plugins: [],
}