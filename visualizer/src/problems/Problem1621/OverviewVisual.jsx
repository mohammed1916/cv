// Overview visual: n points, k segments; each segment uses two of n + k - 1 slots, so the count is a binomial value read from Pascal's triangle. Own wording; loops and stops under reduced motion.
const CSS = `.p1621-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1621-svg{width:100%;max-width:360px;height:auto;overflow:visible}
.p1621-t{fill:var(--text);font-size:11px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1621-d{fill:var(--text-dim);font-size:10px;text-anchor:middle}
.p1621-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1621-dot{fill:var(--surface2);stroke:var(--text-dim);stroke-width:1.2}
.p1621-slot{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1621-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1621-line{stroke:var(--border);stroke-width:2}
.p1621-k{opacity:0}
.p1621-k1{animation:p1621-a 8s linear infinite}
.p1621-k2{animation:p1621-b 8s linear infinite}
.p1621-k3{animation:p1621-c 8s linear infinite}
.p1621-k4{animation:p1621-d 8s linear infinite}
.p1621-caps{display:grid;min-height:40px;text-align:center}
.p1621-cap{grid-area:1/1;font-size:12px}
.p1621-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1621-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1621-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1621-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1621-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1621-k{animation:none!important;opacity:0}.p1621-k4{opacity:1}}`

const n = 4
const k = 2
const slots = n + k - 1 // 5
const sx = i => 22 + i * 30
// Pascal rows 0..5 with entries; C(n+k-1, 2k) = C(5, 4) = 5.
const pascal = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]]
const pxAt = (r, j) => 255 + (j - r / 2) * 22
const pyAt = r => 24 + r * 20

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1621-wrap">
        <svg className="p1621-svg" viewBox="0 0 330 150" role="img" aria-label="Four points on a line, five slots between them, and Pascal's triangle with the entry for the count highlighted">
          <line x1="22" y1="30" x2="130" y2="30" className="p1621-line" />
          {[0, 1, 2, 3].map(i => <circle key={i} cx={22 + i * 36} cy="30" r="6" className="p1621-dot" />)}
          <g className="p1621-k p1621-k1">
            <text x="76" y="56" className="p1621-d">n = 4 points</text>
          </g>
          <g className="p1621-k p1621-k2">
            {Array.from({ length: slots }, (_, i) => (
              <g key={i}>
                <rect x={sx(i) - 2} y="78" width="22" height="20" rx="4" className="p1621-slot" />
                <text x={sx(i) + 9} y="88" className="p1621-t">{i + 1}</text>
              </g>
            ))}
            <text x="76" y="116" className="p1621-d">n + k - 1 = 5 slots</text>
          </g>
          <g className="p1621-k p1621-k3">
            {[0, 1, 3, 4].map(i => (
              <rect key={i} x={sx(i) - 2} y="78" width="22" height="20" rx="4" className="p1621-h" />
            ))}
            <text x="76" y="116" className="p1621-d">pick 2k = 4 of the 5 slots</text>
          </g>
          {pascal.map((row, r) => row.map((v, j) => (
            <text key={`${r}-${j}`} x={pxAt(r, j)} y={pyAt(r) + 3} className="p1621-t">{v}</text>
          )))}
          <g className="p1621-k p1621-k4">
            <circle cx={pxAt(5, 1)} cy={pyAt(5) + 2} r="10" className="p1621-h" />
            <text x="255" y="140" className="p1621-r">C(5, 4) = 5</text>
          </g>
        </svg>
        <div className="p1621-caps">
          <div className="p1621-cap p1621-k p1621-k1">Place the 4 points on a line; each segment must sit on two of them.</div>
          <div className="p1621-cap p1621-k p1621-k2">Lay out the slots between points: n + k - 1 = 5 positions in a row.</div>
          <div className="p1621-cap p1621-k p1621-k3">Choose 2k = 4 of those slots as segment ends: each choice is one valid arrangement.</div>
          <div className="p1621-cap p1621-k p1621-k4">That count is a binomial value, found in Pascal's triangle as 5.</div>
        </div>
        <div className="p1621-goal">Goal: the number of ways to place k non-overlapping segments on n points, which is C(n + k - 1, 2k).</div>
      </div>
    </>
  )
}
