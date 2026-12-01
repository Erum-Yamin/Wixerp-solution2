import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss() // Tailwind v4 ka sahi plugin
  ],
  css: {
    postcss: {
      plugins: [], // Yeh line Vite ko bahar wala purana config use karne se rokegi
    },
  },
})