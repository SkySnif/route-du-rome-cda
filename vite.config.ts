import { defineConfig, loadEnv } from 'vite'
import path from 'path'

const env = loadEnv(process.cwd(), '')

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '#': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: env.VITE_HOST ? env.VITE_HOST : 'localhost',
    port: env.VITE_PORT ? Number(env.VITE_PORT) : 5173,
  },
})
