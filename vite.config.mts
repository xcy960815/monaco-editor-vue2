import { resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      'monaco-editor-vue2': resolve(__dirname, 'src/components/index.ts'),
    },
  },
  server: {
    host: '127.0.0.1',
  },
});
