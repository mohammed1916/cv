// Overview visual: generate every number in range, then keep the ones absent from the id list. Own wording; loops and stops under reduced motion.
const CSS = `.p1613-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1613-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1613-t{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1613-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1613-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1613-have{fill:var(--border);stroke:var(--text-dim);stroke-width:1}
.p1613-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1613-k{opacity:0}
.p1613-k1{animation:p1613-a 8s linear infinite}
.p1613-k2{animation:p1613-b 8s linear infinite}
.p1613-k3{animation:p1613-c 8s linear infinite}
.p1613-k4{animation:p1613-d 8s linear infinite}
.p1613-caps{display:grid;min-height:40px;text-align:center}
.p1613-cap{grid-area:1/1;font-size:12px}
.p1613-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1613-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1613-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1613-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1613-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1613-k{animation:none!important;opacity:0}.p1613-k4{opacity:1}}`

const MAX = 8
const have = [1, 2, 4, 7]
const x = i => 20 + i * 38

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1613-wrap">
        <svg className="p1613-svg" viewBox="0 0 330 120" role="img" aria-label="Numbers one to eight in a row; the ids present are filled and the gaps are highlighted">
          {Array.from({ length: MAX }, (_, i) => i + 1).map(v => (
            <g key={v}>
              <rect x={x(v - 1)} y="30" width="30" height="30" rx="5" className="p1613-n" />
              <text x={x(v - 1) + 15} y="45" className="p1613-t">{v}</text>
              <g className="p1613-k p1613-k2">
                {have.includes(v) && <rect x={x(v - 1)} y="30" width="30" height="30" rx="5" className="p1613-have" />}
              </g>
              <g className="p1613-k p1613-k3">
                {!have.includes(v) && <rect x={x(v - 1)} y="30" width="30" height="30" rx="5" className="p1613-h" />}
              </g>
            </g>
          ))}
          <g className="p1613-k p1613-k1">
            <text x="165" y="92" className="p1613-d">generate 1, 2, 3 ... up to the largest id</text>
          </g>
          <g className="p1613-k p1613-k2">
            <text x="165" y="92" className="p1613-d">filled: ids already in the list (1, 2, 4, 7)</text>
          </g>
          <g className="p1613-k p1613-k3">
            <text x="165" y="92" className="p1613-d">outlined: numbers with no matching id</text>
          </g>
          <g className="p1613-k p1613-k4">
            <text x="165" y="92" className="p1613-t">missing ids: 3, 5, 6, 8</text>
          </g>
        </svg>
        <div className="p1613-caps">
          <div className="p1613-cap p1613-k p1613-k1">Build the full run of numbers from the smallest id to the largest.</div>
          <div className="p1613-cap p1613-k p1613-k2">Mark every number that already appears in the customer list.</div>
          <div className="p1613-cap p1613-k p1613-k3">The numbers left unmarked are the gaps, so they are missing.</div>
          <div className="p1613-cap p1613-k p1613-k4">Return the gaps in ascending order: 3, 5, 6 and 8.</div>
        </div>
        <div className="p1613-goal">Goal: list every number in the id range that no customer has, sorted.</div>
      </div>
    </>
  )
}
