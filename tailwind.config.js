/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Space Grotesk"', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
        mono:    ['"Space Grotesk"', 'monospace'],
        // Keep old names for backward compat
        syne:  ['"Bricolage Grotesque"', '"Space Grotesk"', 'sans-serif'],
        dm:    ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        gold: { DEFAULT: '#C9A84C', light: '#F0D080', dark: '#8B6A1A' },
        ink:  { DEFAULT: '#0A0A0F', 2: '#1A1A2E' },
      },
      animation: {
        'float': 'floatUpDown 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'gradient': 'gradientShift 3s linear infinite',
      },
    },
  },
  plugins: [],
}
