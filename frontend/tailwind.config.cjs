/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        sand: 'rgb(var(--sand) / <alpha-value>)',
        clay: 'rgb(var(--clay) / <alpha-value>)',
        ember: 'rgb(var(--ember) / <alpha-value>)',
        moss: 'rgb(var(--moss) / <alpha-value>)',
      },
      boxShadow: {
        panel: '0 24px 70px -40px rgba(72, 49, 34, 0.45)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Work Sans', 'Segoe UI', 'sans-serif'],
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        drift: 'drift 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
