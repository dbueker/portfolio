import streckenagent from './assets/DBStreckenagentTeaser.png';
import hek from './assets/HEKTeaser.png';
import lightelligence from './assets/LightelligenceTeaser.png';

// Used by the teasers on the home page, and by the header and the "Next project" teaser of the case studies
export const projects = {
  streckenagent: {
    href: '/streckenagent',
    color: '#061350',
    image: streckenagent,
    client: 'Deutsche Bahn',
    project: 'Streckenagent',
    text: 'Designed the shared transport experience for Germany’s second most used mobility app.',
  },
  hek: {
    href: '/hek-service-app',
    color: '#51bcff',
    // The two blues of the gradients behind the screens, see gradients.ts
    gradient: { light: '#d3eeff', strong: '#a9dcff' },
    image: hek,
    client: 'HEK',
    project: 'Service App',
    text: 'Co-led the design refresh of structure and UI. Created clarity in a highly regulated environment.',
  },
  lightelligence: {
    href: '/lightelligence',
    color: '#ff6600',
    image: lightelligence,
    client: 'OSRAM',
    project: 'Lightelligence',
    text: 'Helped build a scalable design system for custom IoT applications.',
  },
};
