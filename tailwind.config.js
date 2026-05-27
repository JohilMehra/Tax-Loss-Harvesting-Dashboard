/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        crypto: {
          dark: '#0f0f23',
          darker: '#0a0a15',
          card: '#1a1a2e',
          accent: '#16a34a',
          'accent-light': '#22c55e',
          muted: '#64748b',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
