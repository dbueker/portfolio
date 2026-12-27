/**
 * Backgrounds for the image tiles of the case studies: slanted gradients that start with a light
 * color at the top and end in the grey of the page. The first layer is a large grey ellipse
 * that gives the color its curved edge. Use a different curve for each tile on a page.
 */
export function curves({ light, strong }: { light: string; strong: string }) {
  return {
    left: `
      radial-gradient(95% 65% at 10% 95%, var(--light) 45%, transparent),
      linear-gradient(205deg, ${strong}, ${light} 40%, var(--light) 78%)`,
    right: `
      radial-gradient(75% 120% at 78% 105%, var(--light) 40%, transparent),
      linear-gradient(200deg, ${light} 10%, ${strong} 35%, ${light} 60%, var(--light) 90%)`,
    center: `
      radial-gradient(60% 100% at 40% 110%, var(--light) 50%, transparent),
      linear-gradient(165deg, ${strong}, ${light} 45%, var(--light) 85%)`,
  };
}
