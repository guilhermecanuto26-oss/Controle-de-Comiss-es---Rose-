/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#e8f0fe',
          100: '#c5d6fc',
          200: '#9cb8f9',
          400: '#5b8ef4',
          500: '#3a6fec',
          600: '#2554d4',
          700: '#1c3ea8',
          800: '#142d7e',
          900: '#0d1e55',
        },
        surface: {
          900: '#0b0f1a',
          800: '#111827',
          700: '#1a2236',
          600: '#1f2a40',
          500: '#263046',
          400: '#2e3a52',
          300: '#3a4861',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
