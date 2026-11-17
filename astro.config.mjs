import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';



export default defineConfig({
  site: 'https://pevaristo.github.io',
  base: 'pedagogia-sbv/',
  vite: {
    plugins: [tailwindcss()],
    esbuild: {
      target: 'esnext'
    }
  }
});
