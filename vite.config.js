import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Modern evergreen browsers: smaller output, no legacy polyfill weight.
    target: 'es2018',
    rollupOptions: {
      output: {
        // React in its own long-lived chunk: page updates don't bust its cache.
        manualChunks: { vendor: ['react', 'react-dom'] },
      },
    },
  },
});
