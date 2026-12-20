/*
  hand-drawn 12x12 pixel icons, one string per row. Letters pick a colour from the palette below
  ('.' is empty); every icon renders as one crisp SVG that scales without blurring.
*/

const COLORS: Record<string, string> = {
  g: "#5fbf4a", // moss
  G: "#2f7a33", // deep moss
  l: "#9be36b", // lime glint
  b: "#3aa0d8", // water
  B: "#1f5f8f", // deep water
  c: "#7fd3ff", // sky
  w: "#eef2e6", // bone
  s: "#8a918b", // stone
  S: "#4c504d", // dark stone
  d: "#6b4a2e", // dirt
  D: "#4a3220", // dark dirt
  k: "#0b0f0a", // night
  y: "#f2d36b", // spark
};

const ICONS = {
  chip: [
    "..s.s.s.s...",
    "..s.s.s.s...",
    "ssSSSSSSSss.",
    "..SkkkkkS...",
    "ssSkggglSss.",
    "..SkgGGgS...",
    "ssSkgGGgSss.",
    "..SklgggS...",
    "ssSSSSSSSss.",
    "..s.s.s.s...",
    "..s.s.s.s...",
    "............",
  ],
  cloud: [
    "............",
    "....wwww....",
    "...wccccw...",
    ".wwccccccw..",
    "wcccccccccw.",
    "wccccccccccw",
    "wbbbbbbbbbbw",
    ".wBBBBBBBBw.",
    "..wwwwwwww..",
    "............",
    "............",
    "............",
  ],
  lock: [
    "....wwww....",
    "...w....w...",
    "...w....w...",
    "...w....w...",
    ".gggggggggg.",
    ".gllggggggg.",
    ".ggggkkgggg.",
    ".ggggkkgggg.",
    ".gggggkgggg.",
    ".GGGGGGGGGG.",
    "............",
    "............",
  ],
  bolt: [
    "......yy....",
    ".....yy.....",
    "....yy......",
    "...yyyyyy...",
    "......yy....",
    ".....yy.....",
    "....yy......",
    "...yy.......",
    "..y.........",
    "............",
    "............",
    "............",
  ],
  term: [
    "wwwwwwwwwwww",
    "wkkkkkkkkkkw",
    "wkgkkkkkkkkw",
    "wkkgkkkkkkkw",
    "wkkkgkkkkkkw",
    "wkkgkkkkkkkw",
    "wkgkkkllllkw",
    "wkkkkkkkkkkw",
    "wwwwwwwwwwww",
    "....ss......",
    "..ssssss....",
    "............",
  ],
  window: [
    "BBBBBBBBBBBB",
    "BgywBBBBBBBB",
    "BBBBBBBBBBBB",
    "BwwwBkkkkkkB",
    "BwgwBkgggkkB",
    "BwwwBkkkkkkB",
    "BwgwBkbbbbkB",
    "BwwwBkkkkkkB",
    "BBBBBBBBBBBB",
    "............",
    "............",
    "............",
  ],
  route: [
    "gg..........",
    "gg..........",
    ".g..........",
    ".gggggb.....",
    "......b.....",
    "......bbbbcc",
    "......b...cc",
    "......b.....",
    "......ggggww",
    "..........ww",
    "............",
    "............",
  ],
  scroll: [
    ".wwwwwwwww..",
    "wsssssssssw.",
    ".wkkkkkkkw..",
    ".wggggkkkw..",
    ".wkkkkkkkw..",
    ".wbbbbbbkw..",
    ".wkkkkkkkw..",
    ".wllllkkkw..",
    ".wkkkkkkkw..",
    "wsssssssssw.",
    ".wwwwwwwww..",
    "............",
  ],
  people: [
    "..gg....bb..",
    ".gggg..bbbb.",
    ".gggg..bbbb.",
    "..gg....bb..",
    ".gggg..bbbb.",
    "gggggggbbbbb",
    "gggggggbbbbb",
    "gg..gg.bb.bb",
    "............",
    "............",
    "............",
    "............",
  ],
  plug: [
    "...s....s...",
    "...s....s...",
    "..wwwwwwww..",
    "..wggggggw..",
    "..wggggggw..",
    "...wggggw...",
    "....wggw....",
    ".....bb.....",
    ".....bb.....",
    "......bbb...",
    "........b...",
    "............",
  ],
  rewind: [
    "............",
    "...b.....b..",
    "..bb....bb..",
    ".bbb...bbb..",
    "bbbbcc.bbbcc",
    ".bbb...bbb..",
    "..bb....bb..",
    "...b.....b..",
    "............",
    "............",
    "............",
    "............",
  ],
  pick: [
    "..ssssss....",
    ".sccccccs...",
    "s...dd..cs..",
    "....dd...s..",
    "...dd.......",
    "...dd.......",
    "..dd........",
    "..dd........",
    ".dd.........",
    ".d..........",
    "............",
    "............",
  ],
  heart: [
    ".gg...gg....",
    "glgg.gggg...",
    "gggggggggg..",
    "gggggggggg..",
    ".gggggggg...",
    "..gggggg....",
    "...gggg.....",
    "....gg......",
    "............",
    "............",
    "............",
    "............",
  ],
  film: [
    "SSSSSSSSSSSS",
    "SwSwSwSwSwSS",
    "SSSSSSSSSSSS",
    "SbbbbcbbbbbS",
    "SbbbccbgggbS",
    "SbbcccggggbS",
    "SSSSSSSSSSSS",
    "SwSwSwSwSwSS",
    "SSSSSSSSSSSS",
    "............",
    "............",
    "............",
  ],
} as const;

export type IconName = keyof typeof ICONS;

export function PixelIcon({ name, size = 32, className }: { name: IconName; size?: number; className?: string }) {
  const rows = ICONS[name];
  const rects: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      if (ch !== "." && COLORS[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={COLORS[ch]} />);
      x += w;
    }
  });
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}
