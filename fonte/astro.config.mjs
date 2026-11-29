import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://incipithouse.com.br',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'never',
  build: {
    // CSS sempre em arquivo: a CSP não precisa liberar estilo inline
    inlineStylesheets: 'never',
    format: 'file',
  },
  integrations: [sitemap({ filter: (p) => !p.endsWith('/404') && !p.endsWith('/compra') })],
});
