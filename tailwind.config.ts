import type { Config } from 'tailwindcss';

/**
 * Design tokens for the Bailey Lab site.
 *
 * To re-skin the site, change the values here — every component reads from
 * these tokens rather than hard-coded hex values.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Page backgrounds — dark navy, paired with the teal of the Morbius artwork.
        paper: '#0A1424', // main page background
        canvas: '#0F1C30', // alternating section background (slightly lighter navy)
        abyss: '#04080F', // deepest navy-black: footer, CTA band, image overlays
        // Typography — light on dark
        ink: {
          DEFAULT: '#EEF3F8',
          soft: '#C3CEDB',
          muted: '#94A3B6',
          faint: '#64748A',
        },
        line: {
          DEFAULT: '#1D2D45',
          strong: '#2B4060',
        },
        /*
         * Teal accent taken from the Morbius artwork.
         * NOTE: this scale runs dark → bright (50 is a deep tint for backgrounds,
         * 600+ are bright enough for text on navy), so the existing class names
         * (text-accent-600/700, decoration-accent-200, …) keep working on the dark theme.
         */
        accent: {
          50: '#062320',
          100: '#0A302D',
          200: '#0F4643',
          300: '#14615C',
          400: '#1A8178',
          500: '#22A399',
          600: '#2EC4B6', // primary — buttons, links, eyebrows
          700: '#5CD6CA',
          800: '#8FE4DB',
          900: '#C6F3EE',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: {
        content: '76rem', // 1216px main container
        prose: '68ch',
      },
      borderRadius: {
        card: '0.75rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.25), 0 8px 24px -12px rgba(0, 0, 0, 0.55)',
        'card-hover': '0 2px 4px rgba(0, 0, 0, 0.3), 0 16px 40px -16px rgba(46, 196, 182, 0.25)',
      },
      transitionTimingFunction: {
        subtle: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
