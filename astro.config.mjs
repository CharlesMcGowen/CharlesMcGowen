import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Project Pages site for CharlesMcGowen/CharlesMcGowen:
// served at https://CharlesMcGowen.github.io/CharlesMcGowen/
export default defineConfig({
  site: 'https://CharlesMcGowen.github.io',
  base: '/CharlesMcGowen',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
