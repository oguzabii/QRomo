import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './providers/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6b4eff',
        accent: '#ff7d59',
        bg: '#f6f7fb'
      }
    }
  },
  plugins: []
} satisfies Config;
