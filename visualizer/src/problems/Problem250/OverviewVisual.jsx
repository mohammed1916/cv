export default function OverviewVisual() {
  const nodes = [[190, 24, "5"], [100, 86, "1"], [280, 86, "5"], [240, 150, "5"], [320, 150, "5"]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4]];
  return (
    <div className="ov250" role="img" aria-label="Each subtree reports whether all its values equal its root; leaves answer first, so the root is checked last">
      <style>{`
.ov250 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov250 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov250 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov250 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov250 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov250 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov250 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov250-hl 6s infinite; }
.ov250 .k0 { animation-delay: 0s; } .ov250 .k1 { animation-delay: 2s; } .ov250 .k2 { animation-delay: 4s; }
.ov250 .mv { fill: var(--primary); animation: ov250-hl 6s infinite; opacity: 0.35; }
.ov250-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov250-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov250-cap 6s infinite; }
.ov250-cap.k1 { animation-delay: 2s; } .ov250-cap.k2 { animation-delay: 4s; }
.ov250-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov250-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov250-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov250 .hl, .ov250 .mv, .ov250-cap { animation: none; }
  .ov250 .hl, .ov250 .mv { opacity: 1; }
  .ov250-caps { display: flex; flex-direction: column; }
  .ov250-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 190">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx hl k" + (i === 3 || i === 4 ? 0 : i === 2 ? 1 : 2)} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="182">univalue subtrees: 4 (two leaves, the 5 with two 5 children, and leaves 5)</text>
      </svg>
      <div className="ov250-caps">
        <span className="ov250-cap">The two leaves 5 are univalue (no children to differ)</span>
        <span className="ov250-cap k1">The 5 with children 5 and 5 matches its children, so it is univalue too</span>
        <span className="ov250-cap k2">Root 5 has a child 1 that differs, so it is not counted; total 4</span>
      </div>
      <div className="ov250-goal">Goal: count univalue subtrees in one bottom-up pass</div>
    </div>
  );
}
