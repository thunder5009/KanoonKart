import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})

// Programmatic Vite dev server usage:
// async function startServer() {
//   const server = await createServer({
//     // any valid InlineConfig
//     configFile: false,
//     root: __dirname,
//     server: { port: 5173 },
//   })
//   await server.listen()
//   server.printUrls()
// }
