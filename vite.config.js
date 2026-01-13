import { defineConfig } from 'vite';
import angular from '@vitejs/plugin-angular';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [angular(), tailwindcss()],
});
