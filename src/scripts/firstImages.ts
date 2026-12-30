/* The images on the first screen of a page are marked with fetchpriority="high". Pages wait for them,
   so that text and images appear together. */

const maxWait = 1000; // Milliseconds. If an image takes longer, the page appears without it.

/** Resolves when the first images of the page are ready to be shown. Also loads them for a page that is not
    visible yet. */
export const firstImagesReady = (page: Document) => {
  const images = [...page.querySelectorAll<HTMLImageElement>('img[fetchpriority="high"]')];
  // An image from another document only starts to load in a copy for this one
  const ready = images.map((image) => (page === document ? image : document.importNode(image)).decode());
  const timeout = new Promise((resolve) => setTimeout(resolve, maxWait));
  return Promise.race([Promise.allSettled(ready), timeout]);
};
