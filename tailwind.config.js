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
          50: '#e4ecff',
          100: '#c6d7ff',
          200: '#8eb4ff',
          300: '#5f8dff',
          400: '#3366dd',
          500: '#0033A0',
          600: '#002d90',
          700: '#00247a',
          800: '#001f65',
          900: '#00184d',
        },
        gold: {
          50: '#fff8d6',
          100: '#fff0b3',
          200: '#ffe380',
          300: '#ffd54f',
          400: '#ffcc20',
          500: '#FFCC00',
          600: '#e6b800',
          700: '#b38e00',
          800: '#806600',
          900: '#4d4300',
        },
        neutral: {
          50: '#f7f7f7',
          100: '#ececec',
          200: '#dbdbdb',
          300: '#c6c6c6',
          400: '#a8a8a8',
          500: '#888888',
          600: '#6f6f6f',
          700: '#525252',
          800: '#393939',
          900: '#222222',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}
