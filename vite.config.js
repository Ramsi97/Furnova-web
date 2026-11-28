import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// During development the API (Furnova-backend) runs on port 4000; the proxy
// lets the app call /api and /uploads without CORS setup.
const API = process.env.VITE_API_PROXY || 'http://localhost:4000'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': API,
      '/uploads': API,
    },
  },
})
