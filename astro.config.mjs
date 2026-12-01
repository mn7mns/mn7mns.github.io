import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mannahmansur27.is-a.dev',
  vite: { plugins: [tailwindcss()] },
});
