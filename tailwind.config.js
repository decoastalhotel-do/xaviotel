/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E0E12',
        'ink-deep': '#0A0A0F',
        cream: '#F6EFE4',
        sand: '#EDE3D3',
        gold: '#C8A25B',
        'gold-dark': '#8A6A2E',
        violet: '#6D4AFF',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(14,14,18,0.35)',
        glow: '0 25px 70px -25px rgba(200,162,91,0.45)',
        card: '0 10px 40px -12px rgba(14,14,18,0.18)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #DCBC80 0%, #C8A25B 45%, #A9833F 100%)',
        'violet-glow': 'radial-gradient(circle at 70% 30%, rgba(109,74,255,0.18), transparent 55%)',
      },
    },
  },
  plugins: [],
}
