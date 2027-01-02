import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keeps the -webkit- prefix that Safari 17 and older need for the frosted glass menu
  vite: {
    build: {
      cssTarget: 'safari16.4',
      // One file with the styles of all pages. Otherwise the home page has a second one, and a click on a link
      // has to wait for it.
      cssCodeSplit: false,
    },
  },
});
