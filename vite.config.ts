import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwind()],
  server: {
    fs: {
      // Custom deny rules replace Vite's defaults.
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/src/assets/resume/Hayden-Lau-CV.pdf'],
    },
  },
})
