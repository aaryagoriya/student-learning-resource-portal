import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configure the React development server
export default defineConfig({
    plugins: [react()],

    server: {
        port: 5173,

        // Forward API requests to Express
        proxy: {
            '/api': {
                target: 'http://localhost:4000',
                changeOrigin: true
            }
        }
    }
});
