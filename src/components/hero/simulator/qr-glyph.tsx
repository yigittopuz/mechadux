/** Dekoratif 21x21 QR deseni (deterministik, okunabilir bir kod değildir). */

const N = 21;

function finder(x: number, y: number, set: Set<string>) {
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 7; j++) {
      const edge = i === 0 || i === 6 || j === 0 || j === 6;
      const core = i >= 2 && i <= 4 && j >= 2 && j <= 4;
      if (edge || core) set.add(`${x + i},${y + j}`);
    }
}

function inFinderZone(x: number, y: number) {
  const z = (a: number, b: number) => x >= a && x < a + 8 && y >= b && y < b + 8;
  return z(0, 0) || z(N - 8, 0) || z(0, N - 8);
}

const CELLS: string[] = (() => {
  const set = new Set<string>();
  finder(0, 0, set);
  finder(N - 7, 0, set);
  finder(0, N - 7, set);
  // Basit LCG ile sabit "veri" modülleri
  let s = 420;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (inFinderZone(x, y)) continue;
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      if (s % 100 < 47) set.add(`${x},${y}`);
    }
  return [...set];
})();

const PATH = CELLS.map((c) => {
  const [x, y] = c.split(",");
  return `M${x} ${y}h1v1h-1z`;
}).join("");

export function QrGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${N} ${N}`} aria-hidden shapeRendering="crispEdges" className={className}>
      <path d={PATH} fill="currentColor" />
    </svg>
  );
}
