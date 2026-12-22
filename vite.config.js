import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|zustand|use-sync-external-store)[\\/]/,
              priority: 20,
            },
            {
              name: 'vendor-3d',
              test: /[\\/]node_modules[\\/](three|@react-three|three-stdlib|react-reconciler|its-fine|suspend-react|react-use-measure)[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
