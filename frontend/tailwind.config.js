/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'respondr-dark': '#0f172a',
        'respondr-blue': '#3b82f6',
        'respondr-red': '#ef4444',
        'respondr-green': '#22c55e',
      }
    },
  },
  plugins: [],
}
