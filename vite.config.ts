import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// A relative base lets the built site run from any folder or sub-path (GitHub Pages, Netlify, a local file server).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
