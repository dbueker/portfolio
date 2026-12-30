import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keeps the -webkit- prefix that Safari 17 and older need for the frosted glass menu
  vite: { build: { cssTarget: 'safari16.4' } },
});
