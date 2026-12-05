import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    // Bind to IPv4 explicitly: on this machine "localhost" resolved to IPv6 (::1) only,
    // which the browser couldn't reach.
    server: {
      host: '127.0.0.1',
      port: 5173,
      proxy: {
        '/api': { target: env.VITE_API_PROXY || 'http://127.0.0.1:5000', changeOrigin: true },
      },
    },
    preview: { host: '127.0.0.1', port: 4173 },
  }
})
