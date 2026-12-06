import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves this project site from /to-whom-it-may-concern/.
export default defineConfig({
  base: '/to-whom-it-may-concern/',
  plugins: [react(), tailwindcss()],
});
