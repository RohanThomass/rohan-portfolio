import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#07111F',
          soft: '#0B1826',
          deep: '#040A13',
        },
        surface: {
          DEFAULT: 'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.09)',
          hover: 'rgba(255,255,255,0.07)',
        },
        ink: {
          DEFAULT: '#E7EDF4',
          muted: '#8B98A9',
          faint: '#5B6674',
        },
        cyan: {
          DEFAULT: '#22D3EE',
          soft: '#67E8F9',
        },
        emerald: {
          DEFAULT: '#34D399',
          soft: '#6EE7B7',
        },
        violet: {
          DEFAULT: '#A78BFA',
          soft: '#C4B5FD',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, transparent, #07111F 92%), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -20px rgba(34,211,238,0.25)',
        card: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 20px 40px -24px rgba(0,0,0,0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
