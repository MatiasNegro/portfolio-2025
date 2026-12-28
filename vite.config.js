import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from './scripts/prerender.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerender()],
  css: {
    // Config inline vuota: impedisce a Vite di ereditare il postcss.config.js
    // del progetto padre (che richiede tailwindcss, qui non installato)
    postcss: { plugins: [] },
  },
})
