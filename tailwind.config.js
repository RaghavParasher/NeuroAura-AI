/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          dark: '#080a14',
          surface: '#0e1224',
          card: '#141a33',
          border: 'rgba(255, 255, 255, 0.08)',
          lavender: '#a855f7',
          violet: '#818cf8',
          teal: '#2dd4bf',
          cyan: '#38bdf8',
          rose: '#f43f5e',
          amber: '#fbbf24',
          calm: '#6ee7b7',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        dyslexic: ['OpenDyslexic', 'Comic Sans MS', 'sans-serif'],
      },
      boxShadow: {
        'neon-lavender': '0 0 25px -5px rgba(168, 85, 247, 0.45)',
        'neon-teal': '0 0 25px -5px rgba(45, 212, 191, 0.45)',
        'neon-rose': '0 0 25px -5px rgba(244, 63, 94, 0.45)',
        'neon-amber': '0 0 25px -5px rgba(251, 191, 36, 0.45)',
      },
      animation: {
        'pulse-calm': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
