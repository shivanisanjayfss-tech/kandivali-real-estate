/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fbf8f2',
          100: '#f5eee1',
          200: '#e8dbbf',
          500: '#b8860b', // Dark Goldenrod
          600: '#996515', // Golden Brown
          800: '#4a3319',
          900: '#1a140e',
        },
      },
    },
  },
  plugins: [],
};
