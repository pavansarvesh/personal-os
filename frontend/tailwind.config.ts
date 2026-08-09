import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0B0B0C',
          900: '#0B0B0C',
          850: '#101012',
          800: '#151517',
          700: '#1C1C1F',
          600: '#242427',
          500: '#2E2E32',
        },
        accent: {
          DEFAULT: '#6C63FF',
          bright: '#8B83FF',
          dim: '#4F49E0',
        },
        success: {
          DEFAULT: '#22C55E',
          bright: '#4ADE80',
          dim: '#16A34A',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        card: '24px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(108,99,255,0.35), 0 0 24px rgba(108,99,255,0.14)',
        'glow-success': '0 0 0 1px rgba(34,197,94,0.35), 0 0 24px rgba(34,197,94,0.12)',
        card: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 12px 32px rgba(0,0,0,0.45)',
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'pulse-dot-success': 'pulseDotSuccess 2s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.4s ease-out both',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(108,99,255,0.6)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 0 4px rgba(108,99,255,0)' },
        },
        pulseDotSuccess: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(34,197,94,0.6)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 0 4px rgba(34,197,94,0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
