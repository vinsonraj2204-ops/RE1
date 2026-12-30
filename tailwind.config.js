/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0a0f1e',
          900: '#0d1428',
          800: '#131c36',
          700: '#1b2748',
          600: '#243356',
        },
        charcoal: {
          900: '#17181c',
          800: '#1f2126',
          700: '#2a2d33',
        },
        ivory: {
          50: '#faf8f3',
          100: '#f5f1e8',
          200: '#ece5d6',
          300: '#ddd2bd',
        },
        gold: {
          300: '#e8cf9a',
          400: '#d9b878',
          500: '#c9a24b',
          600: '#a8863a',
          700: '#86682e',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Jost"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 30px 60px -15px rgba(10,15,30,0.35)',
        card: '0 12px 40px -12px rgba(10,15,30,0.18)',
        gold: '0 8px 30px -8px rgba(201,162,75,0.55)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
