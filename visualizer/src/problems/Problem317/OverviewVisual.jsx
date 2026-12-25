export default function OverviewVisual() {
  const grid = [["B", ".", "."], [".", "4", "."], [".", ".", "B"]];
  return (
    <div className="ov317" role="img" aria-label="Walk outward from each building over empty land, adding distances and counting how many buildings reach each cell; the cell with the lowest total wins">
      <style>{`
.ov317 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov317 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov317 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov317 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov317 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov317 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov317 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov317-hl 6s infinite; }
.ov317 .k0 { animation-delay: 0s; } .ov317 .k1 { animation-delay: 2s; } .ov317 .k2 { animation-delay: 4s; }
.ov317 .mv { fill: var(--primary); animation: ov317-hl 6s infinite; opacity: 0.35; }
.ov317-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov317-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov317-cap 6s infinite; }
.ov317-cap.k1 { animation-delay: 2s; } .ov317-cap.k2 { animation-delay: 4s; }
.ov317-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov317-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov317-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov317 .hl, .ov317 .mv, .ov317-cap { animation: none; }
  .ov317 .hl, .ov317 .mv { opacity: 1; }
  .ov317-caps { display: flex; flex-direction: column; }
  .ov317-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {grid.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (v === "4" ? " hl k2" : "")} x={40 + c * 64} y={10 + r * 52} width="56" height="44" rx="6" /><text className="tx" x={68 + c * 64} y={36 + r * 52}>{v}</text></g>))}
        <rect className="hl k0" x="40" y="10" width="56" height="44" rx="6" />
        <rect className="hl k1" x="168" y="114" width="56" height="44" rx="6" />
        <text className="dm" x="250" y="50">centre: 2 + 2 = 4</text>
        <text className="dm" x="250" y="72">both buildings reach it</text>
      </svg>
      <div className="ov317-caps">
        <span className="ov317-cap">Each building floods outward over empty land and records distances</span>
        <span className="ov317-cap k1">Two buildings reach the centre cell: distances 2 and 2</span>
        <span className="ov317-cap k2">Pick the empty cell with the smallest total distance: 4</span>
      </div>
      <div className="ov317-goal">Goal: the empty land cell with minimum total distance to all buildings</div>
    </div>
  );
}
