export default function OverviewVisual() {
  const rects = [[0, 0, 2, 2], [2, 0, 4, 2], [0, 2, 4, 4]];
  return (
    <div className="ov391" role="img" aria-label="Add up the rectangle areas and check the corners: a perfect tiling has equal total area to the big square, and only the four outer corners appear an odd number of times">
      <style>{`
.ov391 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov391 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov391 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov391 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov391 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov391 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov391 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov391-hl 6s infinite; }
.ov391 .k0 { animation-delay: 0s; } .ov391 .k1 { animation-delay: 2s; } .ov391 .k2 { animation-delay: 4s; }
.ov391 .mv { fill: var(--primary); animation: ov391-hl 6s infinite; opacity: 0.35; }
.ov391-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov391-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov391-cap 6s infinite; }
.ov391-cap.k1 { animation-delay: 2s; } .ov391-cap.k2 { animation-delay: 4s; }
.ov391-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov391-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov391-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov391 .hl, .ov391 .mv, .ov391-cap { animation: none; }
  .ov391 .hl, .ov391 .mv { opacity: 1; }
  .ov391-caps { display: flex; flex-direction: column; }
  .ov391-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {rects.map(([x1, y1, x2, y2], i) => <rect key={i} className={"bx hl k" + i} x={20 + x1 * 30} y={10 + y1 * 30} width={(x2 - x1) * 30} height={(y2 - y1) * 30} rx="2" />)}
        <text className="dm" x="250" y="40">area 4 + 4 + 8 = 16</text>
        <text className="dm" x="250" y="60">square 4 × 4 = 16</text>
        <text className="dm" x="250" y="90">outer corners appear once: true</text>
      </svg>
      <div className="ov391-caps">
        <span className="ov391-cap">Three rectangles: 2 × 2, 2 × 2 and 4 × 2 as one tile</span>
        <span className="ov391-cap k1">Total area 16 equals the 4 × 4 bounding square</span>
        <span className="ov391-cap k2">Each outer corner appears exactly once; no inner corner is left over, so return true</span>
      </div>
      <div className="ov391-goal">Goal: do the rectangles tile a rectangle exactly with no gap or overlap</div>
    </div>
  );
}
