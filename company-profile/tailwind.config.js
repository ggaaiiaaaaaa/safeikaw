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
        obsidian: '#0A0A0A',
        charcoal: '#111111',
        paper: '#F4F4F0',
        paperAlt: '#EAEAE4',
        ink: '#F4F4F0',
        muted: '#8E8E8A',
        hairline: '#262626',
        hairlineLight: '#D4D4D0',
        signal: '#D91E18',
        signalDark: '#A81510',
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
