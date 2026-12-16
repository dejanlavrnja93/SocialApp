import { defineConfig } from 'vite';

export default defineConfig({
  root: 'app',
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5018',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});