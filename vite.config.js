import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    // Config inline vuota: impedisce a Vite di ereditare il postcss.config.js
    // del progetto padre (che richiede tailwindcss, qui non installato)
    postcss: { plugins: [] },
  },
})
