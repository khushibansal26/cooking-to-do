/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        sage: {
          50:  '#f4f7f4',
          100: '#e3ece1',
          200: '#c5d9c2',
          300: '#9abb96',
          400: '#6d9869',
          500: '#4d7a4a',
          600: '#3a6138',
          700: '#2f4e2d',
          800: '#273f26',
          900: '#203420',
        },
        cream: {
          50:  '#fdfcf8',
          100: '#faf7ef',
          200: '#f4edda',
          300: '#ebdfc0',
          400: '#dfcda0',
          500: '#cfb87c',
        },
        clay: {
          50:  '#fdf4f0',
          100: '#fae4d8',
          200: '#f4c5aa',
          300: '#eb9e76',
          400: '#df7645',
          500: '#d05a28',
          600: '#b5461e',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'shimmer': 'shimmer 1.5s infinite',
        'float': 'float 3s ease-in-out infinite',
        'check-pop': 'checkPop 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards',
      },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        checkPop: { from: { transform: 'scale(0)' }, to: { transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}
