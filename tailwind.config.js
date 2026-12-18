/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta Famicom / PS1. Cambiá estos valores para probar otro estilo.
        cream: '#E8E4D9', // blanco amarillento Famicom (fondo)
        paper: '#F1EEE6', // tarjetas
        stone: '#C8C4B8', // gris PS1 (bordes)
        ink: '#2A2A2A', // texto
        muted: '#5F5954', // texto secundario
        accent: '#C2412D', // rojo ladrillo (único acento)
        hover: '#DDD9CE',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { content: '880px' },
    },
  },
  plugins: [],
}
