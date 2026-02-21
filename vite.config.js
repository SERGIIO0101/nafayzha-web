import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    // Limpia la consola de advertencias innecesarias durante el build
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Organiza los archivos generados en carpetas claras
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
  // Base relativa para asegurar que funcione en cualquier subdominio o hosting
  base: './',
})