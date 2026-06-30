// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  // Indicamos dónde buscar clases de Tailwind
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {}
  },
  plugins: []
};