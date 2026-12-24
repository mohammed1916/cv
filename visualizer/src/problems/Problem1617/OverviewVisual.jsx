// Overview visual: list city subsets, keep the connected ones, and bucket each by its largest pairwise distance. Own wording; loops and stops under reduced motion.
const CSS = `.p1617-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1617-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1617-t{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1617-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1617-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1617-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1617-road{stroke:var(--border);stroke-width:2}
.p1617-lit{stroke:var(--primary);stroke-width:3}
.p1617-skip{stroke:var(--text-dim);stroke-width:2;stroke-dasharray:4 4}
.p1617-k{opacity:0}
.p1617-k1{animation:p1617-a 8s linear infinite}
.p1617-k2{animation:p1617-b 8s linear infinite}
.p1617-k3{animation:p1617-c 8s linear infinite}
.p1617-k4{animation:p1617-d 8s linear infinite}
.p1617-caps{display:grid;min-height:40px;text-align:center}
.p1617-cap{grid-area:1/1;font-size:12px}
.p1617-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1617-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1617-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1617-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1617-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1617-k{animation:none!important;opacity:0}.p1617-k4{opacity:1}}`

// Example tree: city 2 links to cities 1, 3 and 4.
const pos = { 1: [70, 40], 2: [160, 75], 3: [250, 40], 4: [160, 135] }
const roads = [[1, 2], [2, 3], [2, 4]]

function City({ id, lit = false }) {
  const [x, y] = pos[id]
  return (
    <g>
      <circle cx={x} cy={y} r="13" className={lit ? 'p1617-h' : 'p1617-n'} />
      <text x={x} y={y} className="p1617-t">{id}</text>
    </g>
  )
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1617-wrap">
        <svg className="p1617-svg" viewBox="0 0 320 170" role="img" aria-label="A tree of four cities; highlighted subsets show connected groups and their largest distance">
          {roads.map(([a, b]) => <line key={`${a}-${b}`} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} className="p1617-road" />)}
          {[1, 2, 3, 4].map(id => <City key={id} id={id} />)}
          <g className="p1617-k p1617-k1">
            <line x1={pos[1][0]} y1={pos[1][1]} x2={pos[2][0]} y2={pos[2][1]} className="p1617-lit" />
            <City id={1} lit /><City id={2} lit />
            <text x="160" y="160" className="p1617-d">{'{1, 2}: connected, largest distance 1'}</text>
          </g>
          <g className="p1617-k p1617-k2">
            <line x1={pos[1][0]} y1={pos[1][1]} x2={pos[3][0]} y2={pos[3][1]} className="p1617-skip" />
            <text x="160" y="160" className="p1617-d">{'{1, 3}: not connected without city 2, skipped'}</text>
          </g>
          <g className="p1617-k p1617-k3">
            <line x1={pos[1][0]} y1={pos[1][1]} x2={pos[2][0]} y2={pos[2][1]} className="p1617-lit" />
            <line x1={pos[2][0]} y1={pos[2][1]} x2={pos[3][0]} y2={pos[3][1]} className="p1617-lit" />
            <City id={1} lit /><City id={2} lit /><City id={3} lit />
            <text x="160" y="160" className="p1617-d">{'{1, 2, 3}: connected, largest distance 2'}</text>
          </g>
          <g className="p1617-k p1617-k4">
            <text x="160" y="160" className="p1617-t">{'distance 1: 3 subsets   distance 2: 4 subsets'}</text>
          </g>
        </svg>
        <div className="p1617-caps">
          <div className="p1617-cap p1617-k p1617-k1">Take a subset of cities; if it is connected through the tree, its largest distance is 1 here.</div>
          <div className="p1617-cap p1617-k p1617-k2">A subset whose cities cannot reach each other inside the subset is skipped.</div>
          <div className="p1617-cap p1617-k p1617-k3">A connected subset of three cities spans a path of length 2, so it counts toward distance 2.</div>
          <div className="p1617-cap p1617-k p1617-k4">Summing every connected subset by its largest distance gives the answer array.</div>
        </div>
        <div className="p1617-goal">Goal: for each distance d, count the connected city subsets whose largest pairwise distance is exactly d.</div>
      </div>
    </>
  )
}
