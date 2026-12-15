import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  // Ikki sahifa: Mini App (index.html) va landing (site/index.html)
  build: {
    rollupOptions: {
      input: {
        app: fileURLToPath(new URL('index.html', import.meta.url)),
        site: fileURLToPath(new URL('site/index.html', import.meta.url)),
      },
    },
  },
  // ngrok orqali mijozga ko'rsatish uchun tashqi domenlarga ruxsat
  server: { host: true, port: 5173, allowedHosts: ['.ngrok-free.app', '.ngrok.app', '.ngrok.io'] },
  preview: { allowedHosts: ['.ngrok-free.app', '.ngrok.app', '.ngrok.io'] },
})
