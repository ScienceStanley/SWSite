import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--aw-color-primary)',
        secondary: 'var(--aw-color-secondary)',
        accent: 'var(--aw-color-accent)',
        default: 'var(--aw-color-text-default)',
        muted: 'var(--aw-color-text-muted)',
        // SwS specific colors
        'sws-purple': {
          50: '#faf5ff',
          300: '#d8b4fe',
          600: '#9333ea', // Primary purple
          900: '#581c87',
        },
        'sws-cyan': {
          50: '#ecfeff',
          300: '#67e8f9',
          500: '#06b6d4', // Primary cyan
          900: '#164e63',
        },
        'sws-black': '#0a0a0a', // Deep black background
      },
      fontFamily: {
        sans: ['var(--aw-font-sans, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
        heading: ['var(--aw-font-heading, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        // SwS specific fonts
        'orbitron': ['Orbitron', ...defaultTheme.fontFamily.sans],
        'rajdhani': ['Rajdhani', ...defaultTheme.fontFamily.sans],
        'pixel': ['"Press Start 2P"', ...defaultTheme.fontFamily.mono],
      },

      animation: {
        fade: 'fadeInUp 1s both',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
