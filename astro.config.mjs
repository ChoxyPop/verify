import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  // Si vas a usar verified.choxypop.com pon la URL aquí:
  site: 'https://obscure-fiesta-g47x4x6jqx653pv79-4321.app.github.dev/'
});