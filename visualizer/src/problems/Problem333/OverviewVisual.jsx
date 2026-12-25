export default function OverviewVisual() {
  const nodes = [[190, 22, "10"], [110, 86, "5"], [270, 86, "15"], [70, 150, "1"], [150, 150, "8"], [290, 150, "7"]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
  return (
    <div className="ov333" role="img" aria-label="Each subtree reports if it is a BST and its size; a node joins a larger BST only when both children are BSTs and it fits between them">
      <style>{`
.ov333 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov333 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov333 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov333 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov333 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov333 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov333 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov333-hl 6s infinite; }
.ov333 .k0 { animation-delay: 0s; } .ov333 .k1 { animation-delay: 2s; } .ov333 .k2 { animation-delay: 4s; }
.ov333 .mv { fill: var(--primary); animation: ov333-hl 6s infinite; opacity: 0.35; }
.ov333-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov333-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov333-cap 6s infinite; }
.ov333-cap.k1 { animation-delay: 2s; } .ov333-cap.k2 { animation-delay: 4s; }
.ov333-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov333-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov333-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov333 .hl, .ov333 .mv, .ov333-cap { animation: none; }
  .ov333 .hl, .ov333 .mv { opacity: 1; }
  .ov333-caps { display: flex; flex-direction: column; }
  .ov333-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {edges.map(([a, b], i) => <line key={i} className="ln" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        <rect className="hl k0" x="48" y="118" width="130" height="28" rx="8" />
        {nodes.map(([x, y, t], i) => <g key={i}><circle className={"bx" + (i === 1 || i === 3 || i === 4 ? " hl k0" : "")} cx={x} cy={y} r="16" /><text className="tx" x={x} y={y + 5}>{t}</text></g>)}
        <text className="dm" x="190" y="170">largest BST subtree: 5 with 1 and 8, size 3</text>
      </svg>
      <div className="ov333-caps">
        <span className="ov333-cap">Node 1 and node 8 are single-value BSTs, each size 1</span>
        <span className="ov333-cap k1">Node 5 fits between 1 and 8: a BST of size 3</span>
        <span className="ov333-cap k2">Node 15 has a non-BST child 7 on its wrong side, so the answer stays 3</span>
      </div>
      <div className="ov333-goal">Goal: size of the largest BST inside a binary tree in one post-order pass</div>
    </div>
  );
}
