import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@data': new URL('./data', import.meta.url).pathname,
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
