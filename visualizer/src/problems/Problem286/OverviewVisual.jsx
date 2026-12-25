export default function OverviewVisual() {
  const grid = [["G", "2", "2"], ["1", "#", "1"], ["2", "1", "G"]];
  return (
    <div className="ov286" role="img" aria-label="Start a breadth-first search from every gate at once; the first time a room is reached gives its shortest distance to any gate">
      <style>{`
.ov286 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov286 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov286 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov286 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov286 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov286 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov286 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov286-hl 6s infinite; }
.ov286 .k0 { animation-delay: 0s; } .ov286 .k1 { animation-delay: 2s; } .ov286 .k2 { animation-delay: 4s; }
.ov286 .mv { fill: var(--primary); animation: ov286-hl 6s infinite; opacity: 0.35; }
.ov286-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov286-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov286-cap 6s infinite; }
.ov286-cap.k1 { animation-delay: 2s; } .ov286-cap.k2 { animation-delay: 4s; }
.ov286-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov286-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov286-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov286 .hl, .ov286 .mv, .ov286-cap { animation: none; }
  .ov286 .hl, .ov286 .mv { opacity: 1; }
  .ov286-caps { display: flex; flex-direction: column; }
  .ov286-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 190">
        {grid.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (v === "#" ? " " : "")} x={60 + c * 80} y={10 + r * 56} width="72" height="46" rx="6" /><text className="tx" x={96 + c * 80} y={38 + r * 56}>{v}</text></g>))}
        <rect className="hl k0" x="60" y="10" width="72" height="46" rx="6" />
        <rect className="hl k2" x="220" y="122" width="72" height="46" rx="6" />
        <rect className="hl k1" x="60" y="66" width="72" height="46" rx="6" />
        <rect className="hl k1" x="140" y="10" width="72" height="46" rx="6" />
        <text className="dm" x="190" y="186">G is a gate, # a wall, numbers are distances after the search</text>
      </svg>
      <div className="ov286-caps">
        <span className="ov286-cap">Both gates go into the queue first (distance 0)</span>
        <span className="ov286-cap k1">Their neighbours get distance 1, then 2: each ring is one step further</span>
        <span className="ov286-cap k2">Every empty room holds its shortest distance to the nearest gate</span>
      </div>
      <div className="ov286-goal">Goal: fill every empty room with the distance to its nearest gate</div>
    </div>
  );
}
