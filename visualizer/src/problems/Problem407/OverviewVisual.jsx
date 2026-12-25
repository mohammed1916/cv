export default function OverviewVisual() {
  const grid = [[3, 3, 3], [3, 1, 3], [3, 3, 3]];
  return (
    <div className="ov407" role="img" aria-label="Water escapes through the lowest border first; expand the lowest frontier cell inward, and a neighbour lower than the current level holds water up to that level">
      <style>{`
.ov407 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov407 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov407 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov407 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov407 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov407 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov407 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov407-hl 6s infinite; }
.ov407 .k0 { animation-delay: 0s; } .ov407 .k1 { animation-delay: 2s; } .ov407 .k2 { animation-delay: 4s; }
.ov407 .mv { fill: var(--primary); animation: ov407-hl 6s infinite; opacity: 0.35; }
.ov407-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov407-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov407-cap 6s infinite; }
.ov407-cap.k1 { animation-delay: 2s; } .ov407-cap.k2 { animation-delay: 4s; }
.ov407-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov407-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov407-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov407 .hl, .ov407 .mv, .ov407-cap { animation: none; }
  .ov407 .hl, .ov407 .mv { opacity: 1; }
  .ov407-caps { display: flex; flex-direction: column; }
  .ov407-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {grid.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (r === 1 && c === 1 ? " hl k2" : (r === 0 || c === 0 || r === 2 || c === 2) ? " hl k0" : "")} x={40 + c * 66} y={12 + r * 50} width="58" height="42" rx="6" /><text className="tx" x={69 + c * 66} y={38 + r * 50}>{v}</text></g>))}
        <text className="dm" x="190" y="164">centre (height 1) holds level 3 - 1 = 2 water</text>
      </svg>
      <div className="ov407-caps">
        <span className="ov407-cap">The border of height 3 is the lowest wall; the frontier starts there</span>
        <span className="ov407-cap k1">Centre cell 1 is below the level 3, so it fills to the level 3</span>
        <span className="ov407-cap k2">Water trapped in the centre: 3 - 1 = 2 units</span>
      </div>
      <div className="ov407-goal">Goal: total trapped water in a height map by expanding from the lowest border</div>
    </div>
  );
}
