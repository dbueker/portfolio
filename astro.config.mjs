import { defineConfig } from 'astro/config';

export default defineConfig({
  // Loads linked pages as soon as their link is visible, so that a click does not have to wait
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // Keeps the -webkit- prefix that Safari 17 and older need for the frosted glass menu
  vite: { build: { cssTarget: 'safari16.4' } },
});
