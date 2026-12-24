// Overview visual: pick two cities, add their road counts, and subtract one if a road joins them. Own wording; loops and stops under reduced motion.
const CSS = `.p1615-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1615-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1615-t{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1615-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1615-r{fill:var(--text);font-size:11px;font-family:monospace;text-anchor:middle}
.p1615-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1615-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1615-road{stroke:var(--text-dim);stroke-width:2}
.p1615-pick{stroke:var(--primary);stroke-width:2;stroke-dasharray:5 4}
.p1615-k{opacity:0}
.p1615-k1{animation:p1615-a 8s linear infinite}
.p1615-k2{animation:p1615-b 8s linear infinite}
.p1615-k3{animation:p1615-c 8s linear infinite}
.p1615-k4{animation:p1615-d 8s linear infinite}
.p1615-caps{display:grid;min-height:40px;text-align:center}
.p1615-cap{grid-area:1/1;font-size:12px}
.p1615-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1615-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1615-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1615-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1615-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1615-k{animation:none!important;opacity:0}.p1615-k4{opacity:1}}`

// Example: four cities, four roads.
const city = { 0: [50, 40], 1: [170, 40], 2: [220, 120], 3: [100, 120] }
const roads = [[0, 1], [0, 3], [1, 2], [1, 3]]
const degree = { 0: 2, 1: 3, 2: 1, 3: 2 }

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1615-wrap">
        <svg className="p1615-svg" viewBox="0 0 280 160" role="img" aria-label="Four cities joined by roads; two chosen cities are linked by their counts">
          {roads.map(([a, b], i) => <line key={i} x1={city[a][0]} y1={city[a][1]} x2={city[b][0]} y2={city[b][1]} className="p1615-road" />)}
          {Object.keys(city).map(k => (
            <g key={k}>
              <circle cx={city[k][0]} cy={city[k][1]} r="12" className="p1615-n" />
              <text x={city[k][0]} y={city[k][1]} className="p1615-t">{k}</text>
            </g>
          ))}
          <g className="p1615-k p1615-k1">
            {Object.keys(city).map(k => (
              <text key={k} x={city[k][0]} y={city[k][1] - 20} className="p1615-r">deg {degree[k]}</text>
            ))}
          </g>
          <g className="p1615-k p1615-k2">
            <line x1={city[0][0]} y1={city[0][1]} x2={city[2][0]} y2={city[2][1]} className="p1615-pick" />
            <circle cx={city[0][0]} cy={city[0][1]} r="16" className="p1615-h" />
            <circle cx={city[2][0]} cy={city[2][1]} r="16" className="p1615-h" />
            <text x="140" y="150" className="p1615-r">0 and 2: 2 + 1 = 3</text>
          </g>
          <g className="p1615-k p1615-k3">
            <line x1={city[1][0]} y1={city[1][1]} x2={city[3][0]} y2={city[3][1]} className="p1615-pick" />
            <circle cx={city[1][0]} cy={city[1][1]} r="16" className="p1615-h" />
            <circle cx={city[3][0]} cy={city[3][1]} r="16" className="p1615-h" />
            <text x="140" y="150" className="p1615-r">1 and 3: 3 + 2 - 1 = 4</text>
          </g>
          <g className="p1615-k p1615-k4">
            <text x="140" y="150" className="p1615-r">best rank over all pairs = 4</text>
          </g>
        </svg>
        <div className="p1615-caps">
          <div className="p1615-cap p1615-k p1615-k1">Count how many roads touch each city.</div>
          <div className="p1615-cap p1615-k p1615-k2">Try a pair with no road between them: their counts simply add.</div>
          <div className="p1615-cap p1615-k p1615-k3">Try a pair joined by a road: that road was counted twice, so subtract one.</div>
          <div className="p1615-cap p1615-k p1615-k4">Keep the largest rank found over every pair of cities.</div>
        </div>
        <div className="p1615-goal">Goal: the largest number of roads touching either of two chosen cities.</div>
      </div>
    </>
  )
}
