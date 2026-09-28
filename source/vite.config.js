import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: '127.0.0.1'
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname || '.', 'src')
    }
  },
  optimizeDeps: {
    esbuildOptions: {
      absWorkingDir: resolve(import.meta.dirname || '.')
    }
  }
})
