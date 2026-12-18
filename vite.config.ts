import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' hace que el build funcione en Vercel, Netlify o GitHub Pages sin tocar nada
export default defineConfig({
  plugins: [react()],
  base: './',
})
