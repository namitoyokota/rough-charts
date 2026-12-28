import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: { exclude: ['rough-charts', 'react-roughjs'] },
  resolve: { dedupe: ['react', 'react-dom'] },
})
