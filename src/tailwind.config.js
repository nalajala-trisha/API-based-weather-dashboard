/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tp-blue': '#2a3f54', // Tutorialspoint Navy
        'tp-green': '#4caf50', // Tutorialspoint Green
      },
    },
  },
  plugins: [],
}