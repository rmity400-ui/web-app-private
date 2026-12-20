/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#080B10',
          secondary: '#10151D',
          tertiary: '#151D28',
        },
        accent: {
          primary: '#16A34A',
          hover: '#15803D',
          muted: '#14532D',
          glow: 'rgba(22, 163, 74, 0.15)',
        },
        border: {
          default: '#263241',
          highlight: '#384B61',
        },
        text: {
          primary: '#E5E7EB',
          secondary: '#94A3B8',
          muted: '#64748B',
        }
      },
    },
  },
  plugins: [],
}
