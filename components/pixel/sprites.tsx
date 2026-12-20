/*
  2D pixel sprites for the site: the ornament above section kickers, sparkles, drifting clouds and
  the little robot that walks across the closing scene. Each is a grid of characters; '.' is empty.
*/

const PAL: Record<string, string> = {
  k: "#0e120d",
  w: "#fbfaf4",
  g: "#4fae3c",
  G: "#2f7a33",
  l: "#8fdc6a",
  b: "#2f8fd0",
  B: "#1f5f8f",
  c: "#7fd3ff",
  s: "#c9cdbd",
  y: "#f2d36b",
};

export function Sprite({
  rows,
  scale = 4,
  className,
  title,
}: {
  rows: readonly string[];
  scale?: number;
  className?: string;
  title?: string;
}) {
  const w = rows[0].length;
  const h = rows.length;
  const rects: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const ch = row[x];
      let n = 1;
      while (x + n < w && row[x + n] === ch) n++;
      if (PAL[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={n} height={1} fill={PAL[ch]} />);
      x += n;
    }
  });
  return (
    <svg
      className={className}
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title && <title>{title}</title>}
      {rects}
    </svg>
  );
}

/* a sprout between two leaves and two water drops: growth from the ground up */
const ORNAMENT = [
  "..............l..............",
  ".............lgl.............",
  "......b.....lgGgl.....b......",
  ".....bcb.....gGg.....bcb.....",
  "......b..g....G....g..b......",
  "........ggl...G...lgg........",
  ".......gGGgl..G..lgGGg.......",
  "........gGGgg.G.ggGGg........",
  "..........ggGGGGGgg..........",
  "kkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
];

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <span className={`px-orn ${className}`}>
      <Sprite rows={ORNAMENT} scale={3} />
    </span>
  );
}

const SPARK = ["...b...", "...b...", "..bcb..", "bbcwcbb", "..bcb..", "...b...", "...b..."];
const SPARK_G = ["...g...", "...g...", "..glg..", "gglwlgg", "..glg..", "...g...", "...g..."];

export function Sparkle({ tone = "sea", scale = 2, className }: { tone?: "sea" | "moss"; scale?: number; className?: string }) {
  return <Sprite rows={tone === "sea" ? SPARK : SPARK_G} scale={scale} className={className} />;
}

const CLOUD = [
  "......wwwww.........",
  "....wwwwwwwww.......",
  "...wwwwwwwwwww.www..",
  ".wwwwwwwwwwwwwwwwwww",
  "wwwwwwwwwwwwwwwwwwww",
  ".ssssssssssssssssss.",
];

export function Cloud({ className }: { className?: string }) {
  return <Sprite rows={CLOUD} scale={5} className={className} />;
}

/* the robot: two frames of a walk cycle, swapped by CSS (.px-bot) */
const BOT_A = [
  "....kk......",
  "....kk......",
  "..kkkkkkkk..",
  ".kwwwwwwwwk.",
  ".kwbbwwbbwk.",
  ".kwbcwwbcwk.",
  ".kwwwwwwwwk.",
  ".kwwggggwwk.",
  "..kkkkkkkk..",
  ".kGgggggggk.",
  "kkGgllllggkk",
  "..Gggggggg..",
  "..kk....kk..",
  ".kk......kk.",
];
const BOT_B = [
  "....kk......",
  "....kk......",
  "..kkkkkkkk..",
  ".kwwwwwwwwk.",
  ".kwbbwwbbwk.",
  ".kwbcwwbcwk.",
  ".kwwwwwwwwk.",
  ".kwwggggwwk.",
  "..kkkkkkkk..",
  ".kGgggggggk.",
  "kkGgllllggkk",
  "..Gggggggg..",
  "...kk..kk...",
  "...kk..kk...",
];

export function Bot() {
  return (
    <span className="px-bot" aria-hidden="true">
      <Sprite rows={BOT_A} scale={4} className="px-bot__a" />
      <Sprite rows={BOT_B} scale={4} className="px-bot__b" />
    </span>
  );
}

/* a flat 2D horizon of rolling pixel hills, in three layers for parallax */
function ridge(heights: number[], step: number) {
  // a stepped outline across a 320 x 40 box, one plateau per height
  let d = `M0 40V${40 - heights[0]}`;
  heights.forEach((h, i) => {
    if (i > 0) d += `V${40 - h}`;
    d += `H${Math.min(320, (i + 1) * step)}`;
  });
  return d + "V40Z";
}
const FAR = [18, 20, 22, 22, 24, 26, 26, 24, 22, 20, 20, 22, 26, 28, 28, 26, 24, 22, 22, 24];
const MID = [10, 12, 14, 18, 18, 16, 12, 10, 10, 12, 16, 20, 20, 18, 14, 12, 12, 14, 16, 14];
const NEAR = [6, 6, 8, 10, 10, 8, 6, 6, 8, 10, 12, 12, 10, 8, 6, 6, 8, 8, 6, 6];

export function Hills() {
  return (
    <div className="px-hills" aria-hidden="true">
      <svg className="px-hills__l px-hills__l--far" viewBox="0 0 320 40" preserveAspectRatio="none" shapeRendering="crispEdges" data-parallax="0.06">
        <path d={ridge(FAR, 16)} fill="#d5e6d2" />
      </svg>
      <svg className="px-hills__l px-hills__l--mid" viewBox="0 0 320 40" preserveAspectRatio="none" shapeRendering="crispEdges" data-parallax="0.12">
        <path d={ridge(MID, 16)} fill="#9fcde9" />
      </svg>
      <svg className="px-hills__l px-hills__l--near" viewBox="0 0 320 40" preserveAspectRatio="none" shapeRendering="crispEdges">
        <path d={ridge(NEAR, 16)} fill="#4fae3c" />
        <path d="M0 37H320V40H0Z" fill="#2f7a33" />
      </svg>
    </div>
  );
}
