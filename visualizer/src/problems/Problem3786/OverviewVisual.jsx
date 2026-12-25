// Overview visual for Problem 3786: measure the path length between every pair of nodes that share a group label, and add those lengths up.
const GOAL = 'Add the path length of every pair of nodes that share a group label'

const NODES = [['A', 0], ['B', 1], ['C', 0], ['D', 1]]

export default function OverviewVisual() {
  return (
    <div className="ov3786" role="img" aria-label={GOAL}>
      <style>{`
.ov3786{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3786 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3786 .node{fill:var(--surface);stroke:var(--border)}
.ov3786 .g0{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3786 .g1{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3786 .link{stroke:var(--text-dim);stroke-width:1.5}
.ov3786 .pair{stroke:var(--primary);stroke-width:2;stroke-dasharray:90;stroke-dashoffset:90;animation:ov3786-pair 8s ease-in-out infinite}
@keyframes ov3786-pair{0%,15%{stroke-dashoffset:90}45%,100%{stroke-dashoffset:0}}
.ov3786 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3786 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3786 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3786 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3786 *{animation:none!important}.ov3786 .pair{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Label 0 (solid) pairs A and C; label 1 (dashed) pairs B and D</text>
        <line className="link" x1="80" y1="60" x2="180" y2="60" />
        <line className="link" x1="180" y1="60" x2="260" y2="60" />
        <line className="link" x1="260" y1="60" x2="360" y2="60" />
        <path className="pair" d="M80,30 Q220,0 360,30" />
        {NODES.map(([name, g], i) => {
          const x = 80 + i * 93
          return (
            <g key={name}>
              <circle className={g === 0 ? 'g0' : 'g1'} cx={x} cy="60" r="18" />
              <text className="txt" x={x} y="60">{name}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="108">A to C is 2 steps along the path; add it to the group-0 total</text>
        <text className="lbl" x="220" y="132">Sum all same-label pair distances for the answer</text>
      </svg>
      <div className="cap">Each same-label pair contributes its path length; the total sums them all.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
