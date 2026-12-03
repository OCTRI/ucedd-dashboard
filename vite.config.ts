import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  base: '/ucedd-dashboard/',
  build: {
    outDir: 'ucedd-dashboard',
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      input: 'index.html'
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: [
          'color-functions',
          'global-builtin',
          'if-function',
          'import'
        ]
      }
    }
  },
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  preview: {
    port: 8000
  },
  server: {
    port: 8000
  }
});
