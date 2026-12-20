/*
  the site's pixel sprites, drawn in code and exposed once as CSS custom properties (SPRITE_CSS,
  put in the site layout's <head>):
    --fr-*    9-slice frames with stepped corners, like an old RPG dialog box. Used with
              border-image (see .px-frame in app/(site)/pixel.css), so every panel, button and card
              gets crisp pixel corners at any size.
    --cur*    the pixel cursors.
*/

type Grid = string[];

function svgUrl(rows: Grid, colors: Record<string, string>, size?: number) {
  const h = rows.length;
  const w = rows[0].length;
  let rects = "";
  rows.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const ch = row[x];
      let n = 1;
      while (x + n < w && row[x + n] === ch) n++;
      if (colors[ch]) rects += `<rect x='${x}' y='${y}' width='${n}' height='1' fill='${colors[ch]}'/>`;
      x += n;
    }
  });
  const dims = size ? ` width='${size}' height='${size}'` : "";
  const s = `<svg xmlns='http://www.w3.org/2000/svg'${dims} viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${rects}</svg>`;
  return `url("data:image/svg+xml,${s.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E")}")`;
}

/* an 8x8 frame: B border, F fill, H highlight, S inner shade. Slice 3 keeps the corners whole. */
const FRAME: Grid = [
  "..BBBB..",
  ".BHHHHB.",
  "BHFFFFSB",
  "BHFFFFSB",
  "BHFFFFSB",
  "BHFFFFSB",
  ".BSSSSB.",
  "..BBBB..",
];
const FLAT: Grid = [
  "..BBBB..",
  ".BFFFFB.",
  "BFFFFFFB",
  "BFFFFFFB",
  "BFFFFFFB",
  "BFFFFFFB",
  ".BFFFFB.",
  "..BBBB..",
];

const frame = (g: Grid, B: string, F: string, H = F, S = F) => svgUrl(g, { B, F, H, S }, 8);

export const SPRITES = {
  // panels
  "fr-paper": frame(FLAT, "#0e120d", "#fbfaf4"),
  "fr-soft": frame(FLAT, "#d9dccd", "#fbfaf4"),
  "fr-night": frame(FLAT, "#26301f", "#0e120d"),
  "fr-glass": frame(FLAT, "#0e120d", "rgba(251,250,244,0.86)"),
  // buttons, with a bevel
  "fr-ink": frame(FRAME, "#0e120d", "#0e120d", "#3a4434", "#000000"),
  "fr-moss": frame(FRAME, "#0e120d", "#4fae3c", "#8fdc6a", "#2f7a33"),
  "fr-sea": frame(FRAME, "#0e120d", "#2f8fd0", "#7fd3ff", "#1f5f8f"),
  "fr-light": frame(FRAME, "#0e120d", "#fbfaf4", "#ffffff", "#d9dccd"),
  // accents
  "fr-moss-line": frame(FLAT, "#2f7a33", "#f1f7ea"),
  "fr-sea-line": frame(FLAT, "#1f5f8f", "#eef5fa"),
  "fr-dash": frame(FLAT, "#8a9384", "transparent"),
};

/* the pixel cursors: an arrow, and a green one over links and buttons */
const ARROW: Grid = [
  "X...........",
  "XX..........",
  "XWX.........",
  "XWWX........",
  "XWWWX.......",
  "XWWWWX......",
  "XWWWWWX.....",
  "XWWWWWWX....",
  "XWWWXXXX....",
  "XWXXWX......",
  "XX..XWX.....",
  ".....XX.....",
];
const cursor = (fill: string) => `${svgUrl(ARROW, { X: "#0e120d", W: fill }, 24)} 1 1`;

export const SPRITE_CSS = `:root{${Object.entries(SPRITES)
  .map(([k, v]) => `--${k}:${v};`)
  .join("")}--cur:${cursor("#fbfaf4")};--cur-go:${cursor("#5fbf4a")};}`;
