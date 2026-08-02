import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#07070b',
          900: '#0a0a0f',
          850: '#0d0d14',
          800: '#111118',
          700: '#16161f',
          600: '#1d1d29',
          500: '#262633',
        },
        accent: {
          DEFAULT: '#ff8c42',
          bright: '#ffa873',
          dim: '#e2741f',
        },
        success: {
          DEFAULT: '#34d399',
          bright: '#6ee7b7',
          dim: '#059669',
        },
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,140,66,0.35), 0 0 24px rgba(255,140,66,0.12)',
        'glow-success': '0 0 0 1px rgba(52,211,153,0.35), 0 0 24px rgba(52,211,153,0.12)',
        card: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px rgba(0,0,0,0.35)',
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'pulse-dot-success': 'pulseDotSuccess 2s ease-in-out infinite',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(255,140,66,0.6)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 0 4px rgba(255,140,66,0)' },
        },
        pulseDotSuccess: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(52,211,153,0.6)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 0 4px rgba(52,211,153,0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
