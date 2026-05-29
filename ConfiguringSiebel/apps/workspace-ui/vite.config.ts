import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@domain': path.resolve(__dirname, '../../packages/domain/src'),
      '@flows': path.resolve(__dirname, '../../packages/flows/src'),
      '@diagnostics': path.resolve(__dirname, '../../packages/diagnostics/src'),
      '@ui-shell': path.resolve(__dirname, '../../packages/ui-shell/src')
    }
  }
});
