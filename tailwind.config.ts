import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B2D4F',
          50: '#f2f5fa',
          100: '#e3e9f3',
          200: '#c2cfe3',
          300: '#92a7cb',
          400: '#5c77ac',
          500: '#3a5590',
          600: '#2b4274',
          700: '#243760',
          800: '#1B2D4F',
          900: '#152439',
          950: '#0d1626',
        },
        orange: {
          DEFAULT: '#E8582A',
          50: '#fef4ee',
          100: '#fde6d7',
          200: '#fac8ae',
          300: '#f6a27a',
          400: '#f17244',
          500: '#E8582A',
          600: '#d33f16',
          700: '#af2f14',
          800: '#8b2718',
          900: '#712316',
        },
        sky: {
          DEFAULT: '#3FA9D6',
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#b9e5fb',
          300: '#7dd1f6',
          400: '#3FA9D6',
          500: '#1f93c7',
          600: '#1275a8',
          700: '#115e88',
          800: '#134f70',
          900: '#15425e',
        },
        ink: '#1A1A2E',
        'gray-fog': '#F5F7FA',
        'gray-mid': '#6B7280',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,0.04), 0 12px 32px -12px rgba(16,24,40,0.18)',
        'card-hover': '0 2px 4px rgba(16,24,40,0.06), 0 28px 50px -16px rgba(27,45,79,0.35)',
        glow: '0 0 0 1px rgba(63,169,214,0.25), 0 20px 50px -20px rgba(63,169,214,0.45)',
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(135deg, #1B2D4F 0%, #152439 55%, #0d1626 100%)',
        'hero-fade': 'linear-gradient(90deg, rgba(13,22,38,0.92) 0%, rgba(21,36,57,0.72) 45%, rgba(27,45,79,0.35) 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '40%': { opacity: '1' },
          '80%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        marquee: 'marquee 32s linear infinite',
        'scroll-dot': 'scroll-dot 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
