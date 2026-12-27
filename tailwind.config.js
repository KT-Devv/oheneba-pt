/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Archivo', 'Arial', 'sans-serif'],
      },
      colors: {
        // Values live in src/index.css so dark mode can swap them.
        mat: 'rgb(var(--mat) / <alpha-value>)', // competition-mat background
        ink: 'rgb(var(--ink) / <alpha-value>)', // the printed line, and all main text
        muted: 'rgb(var(--muted) / <alpha-value>)',
        rule: 'rgb(var(--rule) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)', // form fields and boards
        zone: 'rgb(var(--zone) / <alpha-value>)', // start and finish areas
      },
    },
  },
  plugins: [],
};
