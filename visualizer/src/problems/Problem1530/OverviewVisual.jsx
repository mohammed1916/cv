// Overview visual: leaves grouped by depth under two child subtrees; count pairs whose depth sum is at most the distance limit (3).
const CSS = `.p1530-g{opacity:0;animation:p1530-win 12s infinite}
.p1530-a{animation-delay:0s}.p1530-b{animation-delay:3s}.p1530-c{animation-delay:6s}.p1530-d{animation-delay:9s}
@keyframes p1530-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1530-edge{stroke:var(--border);stroke-width:2}
.p1530-node{fill:var(--surface2);stroke:var(--border);stroke-width:2}
.p1530-leaf{fill:var(--primary)}
.p1530-nt{fill:var(--text);font:600 11px monospace;text-anchor:middle}
.p1530-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1530-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1530-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1530-g{animation:none!important;opacity:0}.p1530-final{opacity:1!important}}`

// Root R, left child L, right child B. Left leaves at depth 1 and 2 below L; right leaf at depth 1 below B.
const POS = { R: [150, 30], L: [80, 90], B: [220, 90], l1: [50, 150], l2: [110, 150], r1: [220, 150] }
const EDGES = [['R', 'L'], ['R', 'B'], ['L', 'l1'], ['L', 'l2'], ['B', 'r1']]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 200" width="100%" role="img" aria-label="Pairs of good leaves under a distance limit of 3">
        {EDGES.map(([u, v]) => (
          <line key={u + v} className="p1530-edge" x1={POS[u][0]} y1={POS[u][1]} x2={POS[v][0]} y2={POS[v][1]} />
        ))}
        {Object.keys(POS).map(k => (
          <g key={k}>
            <circle className={k.startsWith('l') || k.startsWith('r') ? 'p1530-node p1530-leaf' : 'p1530-node'} cx={POS[k][0]} cy={POS[k][1]} r={14} />
            <text className="p1530-nt" x={POS[k][0]} y={POS[k][1] + 4}>{k}</text>
          </g>
        ))}
        <g className="p1530-g p1530-a">
          <text className="p1530-cap" x={150} y={186}>Left subtree leaves: depths 1 and 2 below L</text>
          <text className="p1530-tbl" x={150} y={6}>depth counts left: {'{1:1, 2:1}'}</text>
        </g>
        <g className="p1530-g p1530-b">
          <text className="p1530-cap" x={150} y={186}>Right subtree leaf: depth 1 below B</text>
          <text className="p1530-tbl" x={150} y={6}>depth counts right: {'{1:1}'}</text>
        </g>
        <g className="p1530-g p1530-c">
          <text className="p1530-cap" x={150} y={186}>Pair (depth 1, depth 1): sum 2 is at most 3: good</text>
        </g>
        <g className="p1530-g p1530-d p1530-final">
          <text className="p1530-cap" x={150} y={186}>Pair (depth 2, depth 1): sum 3 is at most 3: good. Total 2</text>
        </g>
      </svg>
    </>
  )
}
