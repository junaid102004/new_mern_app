import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'react-facebook-login': 'react-facebook-login/dist/facebook-login-renderer',
    },
  },
  server: {
    proxy: {
      "/api/": "http://localhost:5019",  // Assuming the backend is running on port 5019
      "/uploads/": "http://localhost:5019",
    },
  },
  build: {
    rollupOptions: {
      external: ['passport-facebook'],  // Prevent backend packages from being bundled
    }
  }
});
