export default function OverviewVisual() {
  const before = [[90, 24, "4"], [50, 90, "2"], [130, 90, "7"], [30, 150, "1"], [70, 150, "3"]];
  const after = [[290, 24, "4"], [250, 90, "7"], [330, 90, "2"], [280, 150, "9"], [310, 150, "6"]];
  const pe = [[0, 1], [0, 2], [1, 3], [1, 4]];
  const ae = [[0, 1], [0, 2], [1, 3], [2, 4]];
  return (
    <div className="ov226" role="img" aria-label="A small tree is mirrored: at each node the left and right children swap, then the same is done on each subtree">
      <style>{`
.ov226 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov226 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov226 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov226 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov226 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov226 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov226 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov226-hl 6s infinite; }
.ov226 .k0 { animation-delay: 0s; } .ov226 .k1 { animation-delay: 2s; } .ov226 .k2 { animation-delay: 4s; }
.ov226 .mv { fill: var(--primary); animation: ov226-hl 6s infinite; opacity: 0.35; }
.ov226-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov226-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov226-cap 6s infinite; }
.ov226-cap.k1 { animation-delay: 2s; } .ov226-cap.k2 { animation-delay: 4s; }
.ov226-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov226-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov226-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov226 .hl, .ov226 .mv, .ov226-cap { animation: none; }
  .ov226 .hl, .ov226 .mv { opacity: 1; }
  .ov226-caps { display: flex; flex-direction: column; }
  .ov226-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {pe.map(([a, b], i) => <line key={"p" + i} className="ln" x1={before[a][0]} y1={before[a][1]} x2={before[b][0]} y2={before[b][1]} />)}
        {ae.map(([a, b], i) => <line key={"a" + i} className="ln" x1={after[a][0]} y1={after[a][1]} x2={after[b][0]} y2={after[b][1]} />)}
        {before.map(([x, y, t], i) => <g key={"b" + i}><circle className="bx" cx={x} cy={y} r="14" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        {after.map(([x, y, t], i) => <g key={"f" + i}><circle className="hl k2" cx={x} cy={y} r="14" /><circle className="bx" cx={x} cy={y} r="14" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <path className="ln" d="M 150 60 L 230 60" />
        <text className="dm" x="190" y="48">mirror</text>
      </svg>
      <div className="ov226-caps">
        <span className="ov226-cap">Original tree: 4 with children 2 and 7</span>
        <span className="ov226-cap k1">At node 4 swap the children: 7 is now on the left</span>
        <span className="ov226-cap k2">Each subtree is swapped the same way, down to the leaves</span>
      </div>
      <div className="ov226-goal">Goal: mirror every node's children so the tree becomes its reflection</div>
    </div>
  );
}
