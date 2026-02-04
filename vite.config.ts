import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // if you serve from subpath, set base: '/your-subpath/'
})
