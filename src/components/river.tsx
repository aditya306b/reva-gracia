// River-line graphics: the Brand Book's visual motif (an infinity loop flowing like a river).
// Pure SVG computed at build time; decorative, so hidden from screen readers.

type Pt = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;
const toPath = (pts: Pt[], close = false) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + (close ? "Z" : "");

/** Point on a lemniscate of Bernoulli; the right (growth) lobe is drawn a little larger, as in the symbol. */
export function loopPoint(t: number, cx: number, cy: number, a: number, grow = 1.1, tilt = 0): Pt {
  const d = 1 + Math.sin(t) ** 2;
  let x = (a * Math.cos(t)) / d;
  let y = (a * Math.sin(t) * Math.cos(t)) / d;
  if (x > 0) { x *= grow; y *= grow; }
  return [cx + x, cy + y + tilt * x];
}

export function loopPath(cx: number, cy: number, a: number, from: number, to: number, grow = 1.1, tilt = 0, n = 120) {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) pts.push(loopPoint(from + ((to - from) * i) / n, cx, cy, a, grow, tilt));
  return toPath(pts);
}

/** Hero graphic: contour lines of a river loop, navy on the left (governance), gold on the right (growth). */
export function HeroRiver({ className = "" }: { className?: string }) {
  const cx = 300, cy = 190;
  const rings = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 600 380" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id="hr-flow" x1="0" x2="1">
          <stop offset="0" stopColor="#0e2244" />
          <stop offset="0.5" stopColor="#12706b" />
          <stop offset="1" stopColor="#c29a4b" />
        </linearGradient>
      </defs>
      {rings.map((i) => {
        const a = 250 - i * 26;
        return (
          <path
            key={i}
            d={loopPath(cx, cy, a, 0, Math.PI * 2, 1.1, -0.04, 220)}
            pathLength={1}
            fill="none"
            stroke="url(#hr-flow)"
            strokeWidth={i === 0 ? 2.2 : 1.1}
            strokeOpacity={i === 0 ? 0.9 : 0.42 - i * 0.06}
            className="river-draw"
            style={{ ["--d" as string]: `${0.15 + i * 0.18}s` }}
          />
        );
      })}
      <path d={loopPath(cx, cy, 250, Math.PI / 2, (3 * Math.PI) / 2, 1.1, -0.04)} pathLength={1} fill="none" stroke="#0e2244" strokeWidth={9} strokeLinecap="round" className="river-draw" style={{ ["--d" as string]: "0.2s" }} />
      <path d={loopPath(cx, cy, 250, -Math.PI / 2, Math.PI / 2, 1.1, -0.04)} pathLength={1} fill="none" stroke="#c29a4b" strokeWidth={9} strokeLinecap="round" className="river-draw" style={{ ["--d" as string]: "0.9s" }} />
    </svg>
  );
}

/** A thin flowing rule: two currents that cross, used to edge sections. */
export function RiverRule({ className = "", light = false }: { className?: string; light?: boolean }) {
  const w = 1440, h = 40;
  const wave = (phase: number, amp: number) => {
    const pts: Pt[] = [];
    for (let x = 0; x <= w; x += 12) pts.push([x, h / 2 + amp * Math.sin((x / w) * Math.PI * 3 + phase)]);
    return toPath(pts);
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={className} aria-hidden focusable="false">
      <path d={wave(0, 9)} fill="none" stroke={light ? "#6fa9a4" : "#0e2244"} strokeOpacity={light ? 0.6 : 0.22} strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
      <path d={wave(Math.PI, 11)} fill="none" stroke="#c29a4b" strokeOpacity={0.75} strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
