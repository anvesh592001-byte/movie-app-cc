import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cine: {
          black: '#08090b',
          charcoal: '#121316',
          charcoal2: '#1a1b1f',
          border: '#2a2b30',
          red: '#e11d2e',
          redDark: '#a3121f',
          redGlow: 'rgba(225, 29, 46, 0.45)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backgroundImage: {
        'fade-bottom': 'linear-gradient(to bottom, transparent 0%, #08090b 100%)',
        'fade-top': 'linear-gradient(to top, transparent 0%, #08090b 100%)',
        'fade-left': 'linear-gradient(to left, transparent 0%, #08090b 85%)',
        'fade-right': 'linear-gradient(to right, transparent 60%, rgba(8,9,11,0.9) 100%)',
      },
      boxShadow: {
        glow: '0 0 24px rgba(225, 29, 46, 0.35)',
        card: '0 10px 30px -10px rgba(0,0,0,0.6)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
        scaleIn: 'scaleIn 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
