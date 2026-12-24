// Overview visual: count same-label nodes in each subtree, combining child counts bottom-up.
const CSS = `.p1519-g{opacity:0;animation:p1519-win 12s infinite}
.p1519-a{animation-delay:0s}.p1519-b{animation-delay:3s}.p1519-c{animation-delay:6s}.p1519-d{animation-delay:9s}
@keyframes p1519-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1519-edge{stroke:var(--border);stroke-width:2}
.p1519-node{fill:var(--surface2);stroke:var(--border);stroke-width:2}
.p1519-nt{fill:var(--text);font:600 12px monospace;text-anchor:middle}
.p1519-cnt{fill:var(--primary);font:700 12px monospace;text-anchor:middle}
.p1519-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1519-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1519-g{animation:none!important;opacity:0}.p1519-final{opacity:1!important}}`

// Tree: 0(a) -> 1(b), 2(a); 1(b) -> 3(b)
const POS = { 0: [150, 40], 1: [80, 110], 2: [220, 110], 3: [80, 180] }
const LABEL = { 0: 'a', 1: 'b', 2: 'a', 3: 'b' }
const EDGES = [[0, 1], [0, 2], [1, 3]]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 215" width="100%" role="img" aria-label="Counting same-label nodes in each subtree">
        {EDGES.map(([u, v]) => (
          <line key={u + '-' + v} className="p1519-edge" x1={POS[u][0]} y1={POS[u][1]} x2={POS[v][0]} y2={POS[v][1]} />
        ))}
        {Object.keys(POS).map(k => (
          <g key={k}>
            <circle className="p1519-node" cx={POS[k][0]} cy={POS[k][1]} r={15} />
            <text className="p1519-nt" x={POS[k][0]} y={POS[k][1] + 4}>{k}:{LABEL[k]}</text>
          </g>
        ))}
        <g className="p1519-g p1519-a">
          <text className="p1519-cap" x={150} y={210}>Leaves first: node 2 (a) counts 1, node 3 (b) counts 1</text>
        </g>
        <g className="p1519-g p1519-b">
          <text className="p1519-cnt" x={80} y={96}>2</text>
          <text className="p1519-cap" x={150} y={210}>Node 1 (b): its own b plus node 3 gives 2 b's</text>
        </g>
        <g className="p1519-g p1519-c">
          <text className="p1519-cnt" x={150} y={26}>2</text>
          <text className="p1519-cap" x={150} y={210}>Node 0 (a): own a plus node 2 (a) and no a under node 1 gives 2</text>
        </g>
        <g className="p1519-g p1519-d p1519-final">
          <text className="p1519-cap" x={150} y={210}>Answer per node: [2, 2, 1, 1]</text>
        </g>
      </svg>
    </>
  )
}
