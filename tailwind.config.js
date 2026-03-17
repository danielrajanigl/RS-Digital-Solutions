/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#1a2332',
          light:   '#2c3e50',
        },
        ice: {
          DEFAULT: '#f4f8fc',
          light:   '#fafcff',
        },
        frost: '#e1ecf7',
        blue: {
          DEFAULT: '#7EB4E2',
          light:   '#a5cdef',
          dark:    '#5a9ad4',
        },
        snow: '#fafcff',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'fluid-sm':  'clamp(0.875rem, 0.8rem + 0.4vw, 1rem)',
        'fluid-base':'clamp(1rem, 0.9rem + 0.5vw, 1.125rem)',
        'fluid-lg':  'clamp(1.125rem, 1rem + 0.6vw, 1.375rem)',
        'fluid-xl':  'clamp(1.375rem, 1.2rem + 0.9vw, 1.75rem)',
        'fluid-2xl': 'clamp(1.75rem, 1.5rem + 1.3vw, 2.5rem)',
        'fluid-3xl': 'clamp(2.25rem, 1.8rem + 2.3vw, 3.75rem)',
        'fluid-4xl': 'clamp(3rem, 2.2rem + 4vw, 5.5rem)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.5s ease forwards',
        'scale-in':   'scaleIn 0.4s ease forwards',
        'slide-right':'slideRight 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
