import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import optimizeImages from './scripts/optimizeImages.js';

export default defineConfig({
  plugins: [react(), tailwindcss(), optimizeImages()],
  server: {
    watch: {
      ignored: ['**/standalone-home.zip'],
    },
  },
});
