import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { multiplayerPlugin } from './server/multiplayerPlugin';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    multiplayerPlugin()
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false
  }
});
