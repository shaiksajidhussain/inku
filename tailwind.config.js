/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0C0C0E', 2: '#202024', 3: '#2A2A30' },
        accent: { DEFAULT: '#A78BFA', soft: '#C4B5FD', deep: '#7C5CE0' },
        fg: { DEFAULT: '#F5F5F5', dim: '#B4B4BC', mute: '#8A8A94' },
      },
      fontFamily: {
        display: ['"Hiragino Mincho ProN"', '"Yu Mincho"', '"Noto Serif JP"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['ui-sans-serif', '-apple-system', '"SF Pro Display"', 'Inter', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        drift: { '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' }, '50%': { transform: 'translate3d(2%,-3%,0) scale(1.08)' } },
      },
      animation: { float: 'float 7s ease-in-out infinite', drift: 'drift 18s ease-in-out infinite' },
    },
  },
  plugins: [],
}
