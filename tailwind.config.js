/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'playfair': ['var(--font-playfair)', 'serif'],
        'baskerville': ['var(--font-baskerville)', 'serif'],
        'source-serif': ['var(--font-source-serif)', 'serif'],
        'inter': ['var(--font-inter)', 'sans-serif'],
        // Default assignments for semantic use
        'display': ['var(--font-playfair)', 'serif'],
        'literary': ['var(--font-source-serif)', 'serif'],
        'heading': ['var(--font-baskerville)', 'serif'],
        'sans': ['var(--font-inter)', 'sans-serif'],
        'serif': ['var(--font-source-serif)', 'serif'],
      },
      colors: {
        // Keep existing colors for compatibility
        'sage': {
          50: '#f6f7f6',
          100: '#e3e6e3',
          200: '#c7cdc7',
          300: '#a1aba1',
          400: '#7a887a',
          500: '#5e6e5e',
          600: '#4a574a',
          700: '#3d463d',
          800: '#323932',
          900: '#2b302b',
        },
        'cream': {
          50: '#fefdfb',
          100: '#fcf9f5',
          200: '#f8f1e8',
          300: '#f2e4d1',
          400: '#e9d0b0',
          500: '#deb887',
          600: '#c89f6f',
          700: '#a8865c',
          800: '#8a6f4d',
          900: '#715a3f',
        },
        'charcoal': {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#2a2a2a',
        },
        // Add new literary colors for Paris Review design
        'literary': {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        'ink': {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
        'paper': {
          50: '#fefefe',
          100: '#fdfdfd',
          200: '#fafafa',
          300: '#f7f7f7',
          400: '#f1f1f1',
          500: '#e8e8e8',
          600: '#d1d1d1',
          700: '#b4b4b4',
          800: '#8a8a8a',
          900: '#6a6a6a',
        }
      },
      maxWidth: {
        'content': '80rem', // 1280px for Paris Review layout
        'prose': '65ch',
        'literary': '45rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      lineHeight: {
        'literary': '1.6',
        'loose': '1.7',
      },
      animation: {
        'slide-up': 'slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-right': 'slideRight 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-in-left': 'slideInLeft 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      keyframes: {
        slideUp: {
          from: { opacity: '0', transform: 'translateY(60px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-60px)' },
          to: { opacity: '1', transform: 'translateX(0)' }
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-100px)' },
          to: { opacity: '1', transform: 'translateX(0)' }
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' }
        }
      },
      typography: {
        'literary': {
          css: {
            '--tw-prose-body': '#27272a',
            '--tw-prose-headings': '#171717',
            '--tw-prose-lead': '#404040',
            '--tw-prose-links': '#171717',
            '--tw-prose-bold': '#171717',
            '--tw-prose-counters': '#737373',
            '--tw-prose-bullets': '#a3a3a3',
            '--tw-prose-hr': '#e5e5e5',
            '--tw-prose-quotes': '#27272a',
            '--tw-prose-quote-borders': '#d4d4d4',
            '--tw-prose-captions': '#737373',
            '--tw-prose-code': '#171717',
            '--tw-prose-pre-code': '#f4f4f5',
            '--tw-prose-pre-bg': '#171717',
            '--tw-prose-th-borders': '#d4d4d4',
            '--tw-prose-td-borders': '#e5e5e5',
            'max-width': '65ch',
            'line-height': '1.6',
            'font-size': '1.0625rem',
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
