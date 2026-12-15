// vite.config.js
import react from '@vitejs/plugin-react';
export default {
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:8080' }
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  }
};
