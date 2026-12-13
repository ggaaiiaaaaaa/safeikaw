/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    borderRadius: {
      none: '0px',
      sm: '0px',
      DEFAULT: '0px',
      md: '0px',
      lg: '0px',
      xl: '0px',
      '2xl': '0px',
      '3xl': '0px',
      full: '0px',
    },
    extend: {
      colors: {
        obsidian: '#0E2440',
        charcoal: '#08172B',
        paper: '#F8F9FB',
        paperAlt: '#EEF2F6',
        ink: '#F8FAFC',
        muted: '#94A3B8',
        hairline: '#1E3A5F',
        hairlineLight: '#CBD5E1',
        signal: '#F05414',
        signalDark: '#C8400A',
        verified: '#0D7A5F',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
