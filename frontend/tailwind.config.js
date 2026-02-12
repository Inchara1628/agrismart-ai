/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#00ff88', 500: '#00ff88', 600: '#00cc6d', 700: '#009952' },
        secondary: { DEFAULT: '#00d4ff', 500: '#00d4ff', 600: '#00a3cc' },
        accent: { DEFAULT: '#ff0080', 500: '#ff0080', 600: '#cc0066' },
        warning: { DEFAULT: '#ff6b35', 500: '#ff6b35', 600: '#cc4e1a' },
        dark: { bg: '#0a0e27', card: '#1a1f3a', border: '#2a2f4a' }
      },
      boxShadow: {
        'neon-primary': '0 0 20px rgba(0, 255, 136, 0.5)',
        'glow-md': '0 0 20px rgba(0, 255, 136, 0.4)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: { '0%': { boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)' }, '100%': { boxShadow: '0 0 30px rgba(0, 255, 136, 0.8)' } },
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
      },
    },
  },
  plugins: [],
}