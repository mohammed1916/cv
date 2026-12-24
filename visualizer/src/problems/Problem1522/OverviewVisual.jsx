// Overview visual: diameter of an N-ary tree. Each node combines its two deepest child branches.
const CSS = `.p1522-g{opacity:0;animation:p1522-win 12s infinite}
.p1522-a{animation-delay:0s}.p1522-b{animation-delay:3s}.p1522-c{animation-delay:6s}.p1522-d{animation-delay:9s}
@keyframes p1522-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1522-edge{stroke:var(--border);stroke-width:2}
.p1522-path{stroke:var(--primary);stroke-width:4;fill:none}
.p1522-node{fill:var(--surface2);stroke:var(--border);stroke-width:2}
.p1522-nt{fill:var(--text);font:600 12px monospace;text-anchor:middle}
.p1522-h{fill:var(--primary);font:700 11px monospace;text-anchor:middle}
.p1522-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1522-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1522-g{animation:none!important;opacity:0}.p1522-final{opacity:1!important}}`

// Tree: 1 -> 2, 3; 3 -> 4, 5; 5 -> 6
const POS = { 1: [150, 26], 2: [70, 84], 3: [230, 84], 4: [180, 150], 5: [270, 150], 6: [270, 200] }
const EDGES = [[1, 2], [1, 3], [3, 4], [3, 5], [5, 6]]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 320 225" width="100%" role="img" aria-label="Diameter of an N-ary tree">
        {EDGES.map(([u, v]) => (
          <line key={u + '-' + v} className="p1522-edge" x1={POS[u][0]} y1={POS[u][1]} x2={POS[v][0]} y2={POS[v][1]} />
        ))}
        {Object.keys(POS).map(k => (
          <g key={k}>
            <circle className="p1522-node" cx={POS[k][0]} cy={POS[k][1]} r={14} />
            <text className="p1522-nt" x={POS[k][0]} y={POS[k][1] + 4}>{k}</text>
          </g>
        ))}
        <g className="p1522-g p1522-a">
          <text className="p1522-h" x={180} y={172}>h=0</text>
          <text className="p1522-cap" x={150} y={22} textAnchor="middle">Leaves have height 0; node 5 has height 1 (one edge to 6)</text>
        </g>
        <g className="p1522-g p1522-b">
          <text className="p1522-h" x={230} y={70}>h=2</text>
          <text className="p1522-cap" x={160} y={12} textAnchor="middle">At node 3: branches 5 (1+1=2) and 4 (0+1=1) give 3 edges</text>
          <path className="p1522-path" d="M 180 150 L 230 84 L 270 150 L 270 200" />
        </g>
        <g className="p1522-g p1522-c">
          <path className="p1522-path" d="M 70 84 L 150 26 L 230 84 L 270 150 L 270 200" />
          <text className="p1522-cap" x={160} y={12} textAnchor="middle">At node 1: branch 3 (3 edges) and branch 2 (1 edge) give 4</text>
        </g>
        <g className="p1522-g p1522-d p1522-final">
          <path className="p1522-path" d="M 70 84 L 150 26 L 230 84 L 270 150 L 270 200" />
          <text className="p1522-cap" x={160} y={12} textAnchor="middle">Diameter = 4 edges, path 2-1-3-5-6</text>
        </g>
      </svg>
    </>
  )
}
