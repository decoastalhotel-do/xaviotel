/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111917',
          soft: '#18231f',
          deep: '#0a100e',
        },
        cream: {
          DEFAULT: '#f4efe5',
          light: '#faf7f0',
          dark: '#e8dfd0',
        },
        sand: '#ddd0bb',
        gold: {
          DEFAULT: '#c6a15b',
          light: '#e4cc95',
          dark: '#9c7937',
        },
        rust: '#b86643',
        mist: '#a9b2ab',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      maxWidth: {
        shell: '1320px',
      },
      letterSpacing: {
        widest: '0.22em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'soft-pulse': 'soft-pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
