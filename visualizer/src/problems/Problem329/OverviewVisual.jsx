export default function OverviewVisual() {
  const grid = [[1, 2], [4, 3]];
  const path = [[0, 0], [0, 1], [1, 1], [1, 0]];
  return (
    <div className="ov329" role="img" aria-label="The longest path from a cell depends only on its larger neighbours; cache each cell's result so it is computed once">
      <style>{`
.ov329 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov329 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov329 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov329 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov329 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov329 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov329 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov329-hl 6s infinite; }
.ov329 .k0 { animation-delay: 0s; } .ov329 .k1 { animation-delay: 2s; } .ov329 .k2 { animation-delay: 4s; }
.ov329 .mv { fill: var(--primary); animation: ov329-hl 6s infinite; opacity: 0.35; }
.ov329-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov329-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov329-cap 6s infinite; }
.ov329-cap.k1 { animation-delay: 2s; } .ov329-cap.k2 { animation-delay: 4s; }
.ov329-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov329-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov329-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov329 .hl, .ov329 .mv, .ov329-cap { animation: none; }
  .ov329 .hl, .ov329 .mv { opacity: 1; }
  .ov329-caps { display: flex; flex-direction: column; }
  .ov329-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {grid.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className="bx" x={60 + c * 100} y={14 + r * 60} width="84" height="46" rx="8" /><text className="tx" x={102 + c * 100} y={43 + r * 60}>{v}</text></g>))}
        {path.map(([r, c], i) => <rect key={"p" + i} className={"hl k" + Math.min(2, i)} x={60 + c * 100} y={14 + r * 60} width="84" height="46" rx="8" />)}
        <text className="dm" x="190" y="152">path 1 → 2 → 3 → 4 has length 4</text>
      </svg>
      <div className="ov329-caps">
        <span className="ov329-cap">Start at 1; the larger neighbour 2 is the next step</span>
        <span className="ov329-cap k1">From 2, the larger neighbour 3 continues the path</span>
        <span className="ov329-cap k2">From 3 the path reaches 4: the longest increasing path has length 4</span>
      </div>
      <div className="ov329-goal">Goal: longest strictly increasing path in a grid, with memoised cells</div>
    </div>
  );
}
