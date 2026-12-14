import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue(), cloudflare()],
  server: {
    port: 5173,
    open: false,
  },
})
