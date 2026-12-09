import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages'da sayt /women-shop/ manzilida joylashadi.
// Cloudflare va lokal ishlashda baza "/" bo'lib qoladi.
const baza = process.env.GITHUB_PAGES ? '/women-shop/' : '/'

export default defineConfig({
  base: baza,
  plugins: [react()],
})
