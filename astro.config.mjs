import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    cacheDir: 'C:/Users/Paulo/AppData/Local/Temp/danny-fast-food-vite-cache',
    plugins: [tailwindcss()],
  },
});
