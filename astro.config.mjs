// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { base, dominio } from './src/config/site.config.ts';

export default defineConfig({
  site: dominio,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // CSS dentro do HTML: nada de CSS bloqueando a primeira renderização.
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // A política de segurança só aceita JavaScript em arquivo separado.
      assetsInlineLimit: 0,
    },
  },
});
