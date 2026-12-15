import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  // ngrok orqali mijozga ko'rsatish uchun tashqi domenlarga ruxsat
  server: { host: true, port: 5173, allowedHosts: ['.ngrok-free.app', '.ngrok.app', '.ngrok.io'] },
  preview: { allowedHosts: ['.ngrok-free.app', '.ngrok.app', '.ngrok.io'] },
})
