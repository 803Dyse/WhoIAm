/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#050507', 900: '#08080c', 800: '#0e0e14', 700: '#16161f', 600: '#22222e' },
        acid: '#c8ff2e',
        volt: '#22e1ff',
        plasma: '#8a5cff',
        ember: '#ff5c8a',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
