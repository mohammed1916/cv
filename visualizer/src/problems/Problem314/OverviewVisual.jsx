export default function OverviewVisual() {
  const nodes = [[190, 20, "3", 0], [110, 80, "9", -1], [270, 80, "20", 1], [230, 140, "15", 0], [310, 140, "7", 2]];
  return (
    <div className="ov314" role="img" aria-label="Queue each node with its column; breadth-first order gives top-to-bottom and left-to-right inside each column">
      <style>{`
.ov314 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov314 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov314 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov314 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov314 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov314 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov314 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov314-hl 6s infinite; }
.ov314 .k0 { animation-delay: 0s; } .ov314 .k1 { animation-delay: 2s; } .ov314 .k2 { animation-delay: 4s; }
.ov314 .mv { fill: var(--primary); animation: ov314-hl 6s infinite; opacity: 0.35; }
.ov314-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov314-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov314-cap 6s infinite; }
.ov314-cap.k1 { animation-delay: 2s; } .ov314-cap.k2 { animation-delay: 4s; }
.ov314-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov314-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov314-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov314 .hl, .ov314 .mv, .ov314-cap { animation: none; }
  .ov314 .hl, .ov314 .mv { opacity: 1; }
  .ov314-caps { display: flex; flex-direction: column; }
  .ov314-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {[-1, 0, 1, 2].map((c, i) => <g key={c}><text className="dm" x={60 + i * 90} y="164">{"col " + c}</text></g>)}
        {nodes.map(([x, y, t, c], i) => <g key={i}><circle className={"bx hl k" + (c === -1 ? 0 : c === 0 ? 1 : 2)} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="60" y="20">BFS order keeps each column sorted by depth</text>
      </svg>
      <div className="ov314-caps">
        <span className="ov314-cap">Queue the root 3 at column 0</span>
        <span className="ov314-cap k1">Children go to columns -1 (9), 1 (20) and then 15 at column 0 and 7 at column 2</span>
        <span className="ov314-cap k2">Read each column top to bottom: columns give the answer lists</span>
      </div>
      <div className="ov314-goal">Goal: group nodes by column, read left to right</div>
    </div>
  );
}
