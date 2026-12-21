import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' works on GitHub Pages with or without a custom domain
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
