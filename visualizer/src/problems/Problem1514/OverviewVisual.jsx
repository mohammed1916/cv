// Overview visual: most likely path. Always expand the most probable node next and multiply edge chances.
const CSS = `.p1514-g{opacity:0;animation:p1514-win 12s infinite}
.p1514-a{animation-delay:0s}.p1514-b{animation-delay:3s}.p1514-c{animation-delay:6s}.p1514-d{animation-delay:9s}
@keyframes p1514-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1514-node{fill:var(--surface2);stroke:var(--border);stroke-width:2}
.p1514-nt{fill:var(--text);font:600 13px monospace;text-anchor:middle}
.p1514-edge{stroke:var(--border);stroke-width:2}
.p1514-lbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1514-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1514-goal{fill:var(--primary);font:600 12px system-ui}
@media (prefers-reduced-motion: reduce){.p1514-g{animation:none!important;opacity:0}.p1514-final{opacity:1!important}}`

const N = { 0: [40, 70], 1: [150, 22], 2: [260, 70] }

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 200" width="100%" role="img" aria-label="Most likely path from node 0 to node 2">
        <line className="p1514-edge" x1={N[0][0]} y1={N[0][1]} x2={N[1][0]} y2={N[1][1]} />
        <line className="p1514-edge" x1={N[1][0]} y1={N[1][1]} x2={N[2][0]} y2={N[2][1]} />
        <line className="p1514-edge" x1={N[0][0]} y1={N[0][1]} x2={N[2][0]} y2={N[2][1]} />
        <text className="p1514-lbl" x={80} y={36}>0.5</text>
        <text className="p1514-lbl" x={215} y={36}>0.5</text>
        <text className="p1514-lbl" x={150} y={92}>0.3 direct</text>
        {[0, 1, 2].map(k => (
          <g key={k}>
            <circle className="p1514-node" cx={N[k][0]} cy={N[k][1]} r={18} />
            <text className="p1514-nt" x={N[k][0]} y={N[k][1] + 5}>{k}</text>
          </g>
        ))}
        <g className="p1514-g p1514-a">
          <circle cx={N[0][0]} cy={N[0][1]} r={22} fill="none" stroke="var(--primary)" strokeWidth={3} />
          <text className="p1514-cap" x={150} y={135}>Start at node 0 with probability 1.0</text>
          <text className="p1514-lbl" x={150} y={155}>best: 0=1.0, 1=?, 2=?</text>
        </g>
        <g className="p1514-g p1514-b">
          <text className="p1514-cap" x={150} y={135}>Expand 0: node 1 gets 1.0 x 0.5 = 0.5</text>
          <text className="p1514-lbl" x={150} y={155}>best: 1=0.5, 2=0.3 (direct)</text>
        </g>
        <g className="p1514-g p1514-c">
          <circle cx={N[1][0]} cy={N[1][1]} r={22} fill="none" stroke="var(--primary)" strokeWidth={3} />
          <text className="p1514-cap" x={150} y={135}>Most likely unfinished node is 1 (0.5): expand it</text>
          <text className="p1514-lbl" x={150} y={155}>0.5 x 0.5 = 0.25 is not above 0.3, keep 0.3</text>
        </g>
        <g className="p1514-g p1514-d p1514-final">
          <circle cx={N[2][0]} cy={N[2][1]} r={22} fill="none" stroke="var(--primary)" strokeWidth={3} />
          <text className="p1514-cap" x={150} y={135}>Node 2 is settled with the best chance 0.3</text>
          <text className="p1514-lbl" x={150} y={155}>Answer: 0.3 via the direct edge</text>
        </g>
        <text className="p1514-goal" x={150} y={190} textAnchor="middle">Goal: maximum product of edge probabilities to the end</text>
      </svg>
    </>
  )
}
