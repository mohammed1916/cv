// Overview visual: cities link when they share a divisor above a threshold; queries ask whether two cities are in one group. Own wording; loops and stops under reduced motion.
const CSS = `.p1627-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1627-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1627-t{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1627-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1627-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1627-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1627-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1627-link{stroke:var(--primary);stroke-width:2.5}
.p1627-no{stroke:var(--text-dim);stroke-width:2;stroke-dasharray:4 4}
.p1627-k{opacity:0}
.p1627-k1{animation:p1627-a 8s linear infinite}
.p1627-k2{animation:p1627-b 8s linear infinite}
.p1627-k3{animation:p1627-c 8s linear infinite}
.p1627-k4{animation:p1627-d 8s linear infinite}
.p1627-caps{display:grid;min-height:40px;text-align:center}
.p1627-cap{grid-area:1/1;font-size:12px}
.p1627-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1627-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1627-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1627-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1627-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1627-k{animation:none!important;opacity:0}.p1627-k4{opacity:1}}`

// Six cities on a ring; threshold 2, so a shared divisor must be 3 or more.
const pos = { 1: [160, 22], 2: [216, 54], 3: [216, 116], 4: [160, 148], 5: [104, 116], 6: [104, 54] }
const P = id => pos[id]

function City({ id, lit = false }) {
  const [x, y] = P(id)
  return (
    <g>
      <circle cx={x} cy={y} r="13" className={lit ? 'p1627-h' : 'p1627-n'} />
      <text x={x} y={y} className="p1627-t">{id}</text>
    </g>
  )
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1627-wrap">
        <svg className="p1627-svg" viewBox="0 0 320 170" role="img" aria-label="Six cities on a ring; cities 3 and 6 are joined, and queries check whether pairs lie in one group">
          <g className="p1627-k p1627-k1">
            <line x1={P(3)[0]} y1={P(3)[1]} x2={P(6)[0]} y2={P(6)[1]} className="p1627-link" />
            <City id={3} lit /><City id={6} lit />
            <text x="160" y="170" className="p1627-d">shared divisor 3 is above 2: cities 3 and 6 link</text>
          </g>
          <g className="p1627-k p1627-k2">
            <City id={4} lit /><City id={5} lit />
            <text x="160" y="170" className="p1627-d">divisors 4, 5, 6 join no new pair</text>
          </g>
          <g className="p1627-k p1627-k3">
            <line x1={P(3)[0]} y1={P(3)[1]} x2={P(6)[0]} y2={P(6)[1]} className="p1627-link" />
            <City id={3} lit /><City id={6} lit />
            <text x="160" y="170" className="p1627-r">query 3, 6: same group, true</text>
          </g>
          <g className="p1627-k p1627-k4">
            <line x1={P(1)[0]} y1={P(1)[1]} x2={P(4)[0]} y2={P(4)[1]} className="p1627-no" />
            <City id={1} lit /><City id={4} lit />
            <text x="160" y="170" className="p1627-r">query 1, 4: different groups, false</text>
          </g>
        </svg>
        <div className="p1627-caps">
          <div className="p1627-cap p1627-k p1627-k1">For each divisor above the threshold, join its multiples; divisor 3 joins 3 and 6.</div>
          <div className="p1627-cap p1627-k p1627-k2">Larger divisors give no new pairs here, so those cities stay in their own groups.</div>
          <div className="p1627-cap p1627-k p1627-k3">A query for two cities answers true when they end up in one joined group.</div>
          <div className="p1627-cap p1627-k p1627-k4">Cities 1 and 4 share no divisor above 2, so their query is false.</div>
        </div>
        <div className="p1627-goal">Goal: join cities that share a divisor above the threshold, then answer each query by checking the groups.</div>
      </div>
    </>
  )
}
