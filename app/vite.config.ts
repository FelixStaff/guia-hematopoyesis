import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativa: el build (dist/) funciona servido desde cualquier carpeta
export default defineConfig({
  base: './',
  plugins: [react()],
})
