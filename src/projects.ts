import mroContract from './assets/teaser/mro-contract.svg';
import mroSquare from './assets/teaser/mro-square.svg';
import mroCircle from './assets/teaser/mro-circle.svg';
import dbScooters from './assets/cases/db-scooters.png';
import dbStation from './assets/teaser/db-station.png';
import dbScooter from './assets/teaser/db-scooter.png';
import hekHome from './assets/cases/hek-home.png';
import hekMessenger from './assets/teaser/hek-messenger.png';
import osramApp from './assets/teaser/osram-app.png';
import osramDevices1 from './assets/teaser/osram-devices-1.png';
import osramDevices2 from './assets/teaser/osram-devices-2.png';
import osramDevices3 from './assets/teaser/osram-devices-3.png';

// Used by the teasers on the home page, and by the header and the "Next project" teaser of the case studies
// The slash at the end of the addresses matters: without it, Netlify redirects every click first.
export const projects = {
  mro: {
    href: '/aviation-mro/',
    color: '#1f2225',
    preview: {
      screen: { image: mroContract, width: 100, left: 0, top: 0 },
      elements: [
        { image: mroSquare, width: 24, left: 81, top: 34.25, radius: 4.8 },
        { image: mroCircle, width: 24, left: 81, top: 63.6, radius: 12 },
      ],
    },
    client: 'Aviation MRO',
    project: 'Contract Digitization',
    text: 'Designing the process and interface that turn complex contracts into reliable data for maintenance.',
    badge: 'Anonymized',
  },
  streckenagent: {
    href: '/streckenagent/',
    color: '#061350',
    preview: {
      screen: { image: dbScooters, width: 70, left: 11, top: 14, radius: 9 },
      elements: [
        { image: dbStation, width: 84, left: 32, top: 50, radius: 1.8, cardInset: { left: 4.3, right: 2.2 } },
        { image: dbScooter, width: 79, left: 26, top: 81, radius: 1.8 },
      ],
    },
    client: 'Deutsche Bahn',
    project: 'Streckenagent',
    text: 'Designed the shared transport experience for Germany’s second most used mobility app.',
  },
  hek: {
    href: '/hek-service-app/',
    color: '#51bcff',
    // The two blues of the gradients behind the screens, see gradients.ts
    gradient: { light: '#d3eeff', strong: '#a9dcff' },
    preview: {
      screen: { image: hekHome, width: 70, left: 11, top: 14, radius: 9 },
      elements: [{ image: hekMessenger, width: 48, left: 64, top: 54, radius: 1.8 }],
    },
    client: 'HEK',
    project: 'Service App',
    text: 'Co-led the design refresh of structure and UI. Created clarity in a highly regulated environment.',
  },
  lightelligence: {
    href: '/lightelligence/',
    color: '#ff6600',
    preview: {
      screen: { image: osramApp, width: 124, left: -42, top: 18, radius: 3.5 },
      elements: [
        { image: osramDevices1, width: 54, left: 46, top: 46, radius: 1.8 },
        { image: osramDevices2, width: 54, left: 52, top: 57, radius: 1.8 },
        { image: osramDevices3, width: 54, left: 58, top: 68, radius: 1.8 },
      ],
    },
    client: 'OSRAM',
    project: 'Lightelligence',
    text: 'Helped build a scalable design system for custom IoT applications.',
  },
};
