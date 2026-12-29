import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    build: {
      rolldownOptions: {
        input: ['index.html', 'datenschutz/index.html'],
      },
    },
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
    optimizeDeps: {
      include: ['react-plotly.js', 'plotly.js'],
    },
    server: {
      proxy: {
        '/api': {
          target: env.VITE_FASTAPI_URL || 'https://reducer.malwareuniverse.org',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  };
});
