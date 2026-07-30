/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cat: {
          yellow: '#FFCD00',
          yellowHover: '#E6B800',
          black: '#1A1A1A',
          darkGray: '#242424',
          cardBg: '#1E1E1E',
          accentGray: '#333333',
          lightGray: '#F4F5F7',
          border: '#2E2E2E',
          textMuted: '#9CA3AF',
          safetyOrange: '#FF5722',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
