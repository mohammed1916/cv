export default function OverviewVisual() {
  const env = [[2, 3], [5, 4], [6, 4], [6, 7]];
  return (
    <div className="ov354" role="img" aria-label="Sort by width ascending and height descending, so equal widths cannot nest; then find the longest increasing chain of heights (LIS with binary search)">
      <style>{`
.ov354 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov354 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov354 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov354 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov354 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov354 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov354 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov354-hl 6s infinite; }
.ov354 .k0 { animation-delay: 0s; } .ov354 .k1 { animation-delay: 2s; } .ov354 .k2 { animation-delay: 4s; }
.ov354 .mv { fill: var(--primary); animation: ov354-hl 6s infinite; opacity: 0.35; }
.ov354-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov354-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov354-cap 6s infinite; }
.ov354-cap.k1 { animation-delay: 2s; } .ov354-cap.k2 { animation-delay: 4s; }
.ov354-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov354-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov354-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov354 .hl, .ov354 .mv, .ov354-cap { animation: none; }
  .ov354 .hl, .ov354 .mv { opacity: 1; }
  .ov354-caps { display: flex; flex-direction: column; }
  .ov354-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {env.map(([w, h], i) => <g key={i}><rect className={"bx" + (i === 0 || i === 1 || i === 3 ? " hl k" + Math.min(2, i) : "")} x={20 + i * 84} y={100 - h * 12} width={w * 10} height={h * 12} rx="4" /><text className="tx" x={20 + i * 84 + w * 5} y={106 - h * 6}>{w + "×" + h}</text></g>)}
        <text className="dm" x="190" y="140">chain (2,3) → (5,4) → (6,7): 3 envelopes</text>
      </svg>
      <div className="ov354-caps">
        <span className="ov354-cap">Sort by width; the two width-6 envelopes cannot nest, so sort heights descending among equal widths</span>
        <span className="ov354-cap k1">Chain starts at 2×3, next fits 5×4 (both larger)</span>
        <span className="ov354-cap k2">Adding 6×7 completes the chain: 3 envelopes</span>
      </div>
      <div className="ov354-goal">Goal: longest chain of envelopes that each fit inside the next</div>
    </div>
  );
}
