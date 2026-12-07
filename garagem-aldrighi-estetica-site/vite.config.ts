import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { sanity } from './vite-sanity.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sanity()],
  // libera os túneis temporários da Cloudflare para testar no celular
  server: { allowedHosts: ['.trycloudflare.com'] },
  preview: { allowedHosts: ['.trycloudflare.com'] },
})
