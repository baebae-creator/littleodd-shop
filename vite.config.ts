import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://<user>.github.io/littleodd-shop/
// For a custom domain or Vercel root deploy, set VITE_BASE="/".
const base = process.env.VITE_BASE ?? '/littleodd-shop/'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
