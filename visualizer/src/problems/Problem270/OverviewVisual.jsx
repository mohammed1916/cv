export default function OverviewVisual() {
  const nodes = [[190, 22, "4"], [110, 86, "2"], [270, 86, "5"], [60, 150, "1"], [160, 150, "3"]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4]];
  return (
    <div className="ov270" role="img" aria-label="Walk one path from the root toward the target, keeping the closest value seen; at each node go to the side where the target lies">
      <style>{`
.ov270 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov270 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov270 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov270 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov270 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov270 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov270 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov270-hl 6s infinite; }
.ov270 .k0 { animation-delay: 0s; } .ov270 .k1 { animation-delay: 2s; } .ov270 .k2 { animation-delay: 4s; }
.ov270 .mv { fill: var(--primary); animation: ov270-hl 6s infinite; opacity: 0.35; }
.ov270-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov270-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov270-cap 6s infinite; }
.ov270-cap.k1 { animation-delay: 2s; } .ov270-cap.k2 { animation-delay: 4s; }
.ov270-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov270-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov270-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov270 .hl, .ov270 .mv, .ov270-cap { animation: none; }
  .ov270 .hl, .ov270 .mv { opacity: 1; }
  .ov270-caps { display: flex; flex-direction: column; }
  .ov270-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx" + (i === 0 || i === 1 ? " hl k" + i : "")} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="186">target 3.7: closest is 4 (0.3) against 3 (0.7)</text>
      </svg>
      <div className="ov270-caps">
        <span className="ov270-cap">At 4: distance 0.3 is the closest so far; 3.7 is smaller, so go left</span>
        <span className="ov270-cap k1">At 2: distance 1.7 is worse; 3.7 is larger than 2, so go right</span>
        <span className="ov270-cap k2">Right side ends at 3 (distance 0.7), which is worse than 4, so the answer is 4</span>
      </div>
      <div className="ov270-goal">Goal: closest value in O(h) by following one search path</div>
    </div>
  );
}
