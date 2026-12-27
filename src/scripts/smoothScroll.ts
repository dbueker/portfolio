/* Scrolls to an element, or to the top of the page without one. Moves like the mobile menu when it
   opens and closes: --open-duration and --open-curve in global.css. The browser's own smooth
   scrolling does not allow to adjust that. */

let animation: Animation | undefined;
const stop = () => animation?.cancel();

// Visitors who scroll, tap or press a key themselves take over, and so does a page change
for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'astro:before-preparation']) {
  document.addEventListener(event, stop, { passive: true });
}

export const smoothScroll = (element?: HTMLElement | null) => {
  stop();

  const root = document.documentElement;
  const start = window.scrollY;
  const end = root.scrollHeight - window.innerHeight;
  const margin = element ? parseFloat(getComputedStyle(element).scrollMarginTop) : 0;
  const top = element ? start + element.getBoundingClientRect().top - margin : 0;
  const distance = Math.max(0, Math.min(top, end)) - start;

  // "Reduce motion" is set in the operating system
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, start + distance);
    return;
  }

  // An animation without any visible effect. The browser uses it to work out the curve.
  const styles = getComputedStyle(root);
  const current = root.animate(null, {
    duration: parseFloat(styles.getPropertyValue('--open-duration')) * 1000, // seconds to milliseconds
    easing: styles.getPropertyValue('--open-curve').trim(),
    fill: 'forwards',
  });
  animation = current;

  const step = () => {
    // Has no progress anymore after stop()
    const progress = current.effect?.getComputedTiming().progress;
    if (progress == null) return;

    window.scrollTo(0, start + distance * progress);
    if (current.playState === 'finished') current.cancel();
    else requestAnimationFrame(step);
  };
  step();
};
