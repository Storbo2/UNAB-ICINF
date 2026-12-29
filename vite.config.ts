import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], base: process.env.GITHUB_ACTIONS ? '/UNAB-ICINF/' : '/', build: { rollupOptions: { input: { main: 'index.html', malla: 'malla/index.html' } } } });
