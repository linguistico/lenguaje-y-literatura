// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// El dominio final de Vercel se ajusta cuando el docente confirme el nombre del deploy.
export default defineConfig({
  site: 'https://letralab.vercel.app',
  output: 'static',
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
