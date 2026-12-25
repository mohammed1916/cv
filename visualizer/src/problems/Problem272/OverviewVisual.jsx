export default function OverviewVisual() {
  const vals = [1, 2, 4, 5, 7];
  const x = (v) => 20 + v * 46;
  return (
    <div className="ov272" role="img" aria-label="Sorted tree values make the closest ones a contiguous block around the target; grow it from the split point by taking the closer side">
      <style>{`
.ov272 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov272 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov272 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov272 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov272 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov272 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov272 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov272-hl 6s infinite; }
.ov272 .k0 { animation-delay: 0s; } .ov272 .k1 { animation-delay: 2s; } .ov272 .k2 { animation-delay: 4s; }
.ov272 .mv { fill: var(--primary); animation: ov272-hl 6s infinite; opacity: 0.35; }
.ov272-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov272-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov272-cap 6s infinite; }
.ov272-cap.k1 { animation-delay: 2s; } .ov272-cap.k2 { animation-delay: 4s; }
.ov272-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov272-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov272-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov272 .hl, .ov272 .mv, .ov272-cap { animation: none; }
  .ov272 .hl, .ov272 .mv { opacity: 1; }
  .ov272-caps { display: flex; flex-direction: column; }
  .ov272-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="20" y1="62" x2="360" y2="62" />
        {vals.map((v, i) => <g key={i}><circle className="bx" cx={x(v - 1)} cy="62" r="14" /><text className="tx" x={x(v - 1)} y="67">{v}</text></g>)}
        <circle className="mv" cx={x(2.6)} cy="100" r="5" />
        <text className="dm" x={x(2.6)} y="120">target 3.6</text>
        <rect className="hl k0" x={x(2) - 18} y="36" width="36" height="52" rx="10" />
        <rect className="hl k1" x={x(3) - 18} y="36" width="36" height="52" rx="10" />
      </svg>
      <div className="ov272-caps">
        <span className="ov272-cap">Start at the split near 3.6: values 2 and 4 are its nearest neighbours</span>
        <span className="ov272-cap k1">Grow the block with the closer side; 4 (distance 0.4) is taken first</span>
        <span className="ov272-cap k2">Next closer is 5 (distance 1.4), so the k = 2 answers are 4 and 5</span>
      </div>
      <div className="ov272-goal">Goal: the k closest values in O(log n + k) from a sorted order</div>
    </div>
  );
}
