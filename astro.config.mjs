import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dirección pública de la web: la usan el RSS, el sitemap y los enlaces entre idiomas.
// Cámbiala si algún día conectas un dominio propio (p. ej. https://noticiasde.ia)
export default defineConfig({
  site: 'https://noticiasdeia.netlify.app',
  integrations: [sitemap()],
  build: { format: process.env.PREVIEW ? 'file' : 'directory', assets: 'assets' },
});
