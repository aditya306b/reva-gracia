import { loopPath, loopPoint } from "./river";

type Step = { key: string; text: string };

// Where each stage sits on the loop (radians along the lemniscate). Travel order:
// left lobe Adopt -> Use, through the crossing, right lobe Stay -> Refer, and back to Adopt.
const T = [(3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4, Math.PI / 4];

/** "How we look at growth": Adopt, Use, Stay, Refer on a river loop. For navy backgrounds. */
export function FrameworkLoop({ steps }: { steps: Step[] }) {
  const cx = 320, cy = 170, a = 270;
  // Trace order matches T: start at Adopt's position and go the same direction.
  const full = loopPath(cx, cy, a, T[0], T[0] + Math.PI * 2, 1.1, 0, 260);
  const left = loopPath(cx, cy, a, Math.PI / 2, (3 * Math.PI) / 2, 1.1);
  const right = loopPath(cx, cy, a, -Math.PI / 2, Math.PI / 2, 1.1);
  return (
    <figure className="m-0">
      <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-labelledby="loop-title">
        <title id="loop-title">The growth loop: Adopt, then Use, then Stay, then Refer, which brings new customers back to Adopt.</title>
        <path d={left} fill="none" stroke="#8cc5bf" strokeWidth={6} strokeLinecap="round" opacity={0.9} pathLength={1} className="river-draw" />
        <path d={right} fill="none" stroke="#c29a4b" strokeWidth={6} strokeLinecap="round" pathLength={1} className="river-draw" style={{ ["--d" as string]: "0.6s" }} />
        <path id="loop-track" d={full} fill="none" stroke="none" />
        <circle r={6} fill="#f7f3ea" className="bead">
          <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
            <mpath href="#loop-track" />
          </animateMotion>
        </circle>
        {steps.map((s, i) => {
          const [x, y] = loopPoint(T[i], cx, cy, a, 1.1);
          const above = y < cy;
          const leftSide = x < cx;
          return (
            <g key={s.key}>
              <circle cx={x} cy={y} r={19} fill="#0e2244" stroke={leftSide ? "#8cc5bf" : "#c29a4b"} strokeWidth={3} />
              <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={600} fill="#f7f3ea" fontFamily="var(--font-poppins), sans-serif">{i + 1}</text>
              <text x={x} y={above ? y - 32 : y + 50} textAnchor="middle" fontSize={22} fill="#f7f3ea" fontFamily="var(--font-lora), Georgia, serif">{s.key}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
