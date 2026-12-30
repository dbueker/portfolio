import { defineConfig } from 'astro/config';

export default defineConfig({
  // Creates /page.html instead of /page/index.html. Otherwise Netlify redirects every link to /page/ first.
  build: { format: 'file' },
  // Loads linked pages as soon as their link is visible, so that a click does not have to wait
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // Keeps the -webkit- prefix that Safari 17 and older need for the frosted glass menu
  vite: { build: { cssTarget: 'safari16.4' } },
});
