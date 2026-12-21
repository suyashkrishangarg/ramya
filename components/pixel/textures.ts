/*
  CSS drawn in code. DISSOLVE_CSS makes the "pixel dissolve" reveal: seventeen 4 x 4 ordered-dither
  masks (Bayer), from empty to full, stepped through in one keyframe animation, so a block appears
  dot by dot the way old games faded a screen in. Each mask cell is 4 px, the site's pixel size.
*/
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function mask(level: number) {
  let rects = "";
  BAYER.forEach((v, i) => {
    if (v < level) rects += `<rect x='${i % 4}' y='${(i / 4) | 0}' width='1' height='1'/>`;
  });
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4' shape-rendering='crispEdges'>${rects}</svg>`,
  )}")`;
}

const frames = Array.from({ length: 17 }, (_, k) => `${((k / 16) * 100).toFixed(2)}%{-webkit-mask-image:${mask(k)};mask-image:${mask(k)}}`).join("");

export const DISSOLVE_CSS =
  `:root{--px-mask-0:${mask(0)}}` +
  `@keyframes px-dissolve{${frames}}` +
  `@keyframes px-undissolve{${Array.from({ length: 17 }, (_, k) => `${((k / 16) * 100).toFixed(2)}%{-webkit-mask-image:${mask(16 - k)};mask-image:${mask(16 - k)}}`).join("")}}`;
