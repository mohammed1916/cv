// Overview visual: sort the values, drop the lowest and highest 5 percent, and average what is left. Own wording; loops and stops under reduced motion.
const CSS = `.p1619-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1619-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1619-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1619-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1619-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1619-h{fill:color-mix(in srgb,var(--primary) 35%,transparent);stroke:var(--primary);stroke-width:1}
.p1619-drop{fill:color-mix(in srgb,var(--text-dim) 25%,transparent);stroke:var(--text-dim);stroke-width:1;stroke-dasharray:3 2}
.p1619-mean{stroke:var(--primary);stroke-width:2;stroke-dasharray:6 3}
.p1619-k{opacity:0}
.p1619-k1{animation:p1619-a 8s linear infinite}
.p1619-k2{animation:p1619-b 8s linear infinite}
.p1619-k3{animation:p1619-c 8s linear infinite}
.p1619-k4{animation:p1619-d 8s linear infinite}
.p1619-caps{display:grid;min-height:40px;text-align:center}
.p1619-cap{grid-area:1/1;font-size:12px}
.p1619-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1619-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1619-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1619-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1619-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1619-k{animation:none!important;opacity:0}.p1619-k4{opacity:1}}`

// Twenty sorted sample values; 5 percent of 20 is one value on each end.
const sorted = [2, 5, 7, 8, 9, 11, 12, 14, 15, 16, 18, 19, 21, 22, 24, 26, 30, 33, 41, 90]
const base = 130
const bx = i => 8 + i * 16.5
const h = v => v * 1.05
const keptMean = (sorted.slice(1, -1).reduce((s, v) => s + v, 0) / 18).toFixed(1)
const meanY = base - h(Number(keptMean))

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1619-wrap">
        <svg className="p1619-svg" viewBox="0 0 340 160" role="img" aria-label="Twenty bars sorted by height; the lowest and highest are dropped and a mean line is drawn over the rest">
          {sorted.map((v, i) => (
            <rect key={i} x={bx(i)} y={base - h(v)} width="12" height={h(v)} className="p1619-n" />
          ))}
          <g className="p1619-k p1619-k1">
            <text x="170" y="150" className="p1619-d">sorted ascending: 20 values</text>
          </g>
          <g className="p1619-k p1619-k2">
            <rect x={bx(0)} y={base - h(sorted[0])} width="12" height={h(sorted[0])} className="p1619-drop" />
            <rect x={bx(19)} y={base - h(sorted[19])} width="12" height={h(sorted[19])} className="p1619-drop" />
            <text x="170" y="150" className="p1619-d">drop the smallest (2) and the largest (90)</text>
          </g>
          <g className="p1619-k p1619-k3">
            {sorted.slice(1, -1).map((v, i) => (
              <rect key={i} x={bx(i + 1)} y={base - h(v)} width="12" height={h(v)} className="p1619-h" />
            ))}
            <line x1="4" x2="336" y1={meanY} y2={meanY} className="p1619-mean" />
            <text x="170" y="150" className="p1619-d">the 18 values kept are averaged</text>
          </g>
          <g className="p1619-k p1619-k4">
            <text x="170" y="150" className="p1619-r">mean of kept values = {keptMean}</text>
          </g>
        </svg>
        <div className="p1619-caps">
          <div className="p1619-cap p1619-k p1619-k1">Sort the values so the extremes sit at the two ends.</div>
          <div className="p1619-cap p1619-k p1619-k2">Remove a fixed share from each end: 5 percent of 20 values is one value per side.</div>
          <div className="p1619-cap p1619-k p1619-k3">Add up the values in the middle and mark where their mean falls.</div>
          <div className="p1619-cap p1619-k p1619-k4">Divide the kept total by the number kept to get the trimmed mean.</div>
        </div>
        <div className="p1619-goal">Goal: the average of the middle values once the top and bottom 5 percent are removed.</div>
      </div>
    </>
  )
}
