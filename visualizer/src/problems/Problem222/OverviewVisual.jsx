export default function OverviewVisual() {
  const nodes = [[190, 20, "A"], [110, 70, "B"], [270, 70, "C"], [70, 130, "D"], [150, 130, "E"], [240, 130, "F"]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
  return (
    <div className="ov222" role="img" aria-label="Complete tree with six nodes; compare left and right spine heights at each subtree to decide whether to count 2^h - 1 or recurse">
      <style>{`
.ov222 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov222 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov222 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov222 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov222 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov222 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov222 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov222-hl 6s infinite; }
.ov222 .k0 { animation-delay: 0s; } .ov222 .k1 { animation-delay: 2s; } .ov222 .k2 { animation-delay: 4s; }
.ov222 .mv { fill: var(--primary); animation: ov222-hl 6s infinite; opacity: 0.35; }
.ov222-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov222-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov222-cap 6s infinite; }
.ov222-cap.k1 { animation-delay: 2s; } .ov222-cap.k2 { animation-delay: 4s; }
.ov222-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov222-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov222-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov222 .hl, .ov222 .mv, .ov222-cap { animation: none; }
  .ov222 .hl, .ov222 .mv { opacity: 1; }
  .ov222-caps { display: flex; flex-direction: column; }
  .ov222-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 190">
        {edges.map(([a, b], i) => (
          <line key={"e" + i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
        <rect className="hl k0" x="30" y="50" width="160" height="110" rx="12" />
        <rect className="hl k1" x="210" y="50" width="120" height="110" rx="12" />
        {nodes.map(([x, y, t], i) => (
          <g key={"n" + i}>
            <circle className="bx" cx={x} cy={y} r="16" />
            <text className="tx" x={x} y={y + 5}>{t}</text>
          </g>
        ))}
        <text className="dm" x="190" y="180">left spine 3, right spine 2: not equal, recurse</text>
      </svg>
      <div className="ov222-caps">
        <span className="ov222-cap">At the root the left spine is 3 deep and the right spine is 2, so recurse</span>
        <span className="ov222-cap k1">Subtree at B has equal spines of 2: it is perfect, so count 2^2 - 1 = 3</span>
        <span className="ov222-cap k2">Subtree at C has spines 2 and 1: recurse; total = 1 + 3 + 2 = 6</span>
      </div>
      <div className="ov222-goal">Goal: count nodes in O(log^2 n) by trusting perfect subtrees</div>
    </div>
  );
}
