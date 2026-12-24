// Overview visual: a pointer walks the parentheses, a depth counter rises and falls, and the best depth is kept. Own wording; loops and stops under reduced motion.
const CSS = `.p1614-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1614-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1614-t{fill:var(--text);font-size:16px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1614-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1614-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1614-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1614-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1614-ptr{fill:var(--primary)}
.p1614-k{opacity:0}
.p1614-k1{animation:p1614-a 8s linear infinite}
.p1614-k2{animation:p1614-b 8s linear infinite}
.p1614-k3{animation:p1614-c 8s linear infinite}
.p1614-k4{animation:p1614-d 8s linear infinite}
.p1614-caps{display:grid;min-height:40px;text-align:center}
.p1614-cap{grid-area:1/1;font-size:12px}
.p1614-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1614-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1614-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1614-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1614-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1614-k{animation:none!important;opacity:0}.p1614-k4{opacity:1}}`

const expr = '(()())'
const cx = i => 34 + i * 48

// Each step: pointer index, depth after the character, best so far.
const steps = [
  { cls: 'p1614-k1', at: 0, depth: 1, best: 1 },
  { cls: 'p1614-k2', at: 1, depth: 2, best: 2 },
  { cls: 'p1614-k3', at: 2, depth: 1, best: 2 },
  { cls: 'p1614-k4', at: 5, depth: 0, best: 2 },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1614-wrap">
        <svg className="p1614-svg" viewBox="0 0 300 130" role="img" aria-label="The string of parentheses with a pointer that moves along it and a depth readout">
          {[...expr].map((ch, i) => (
            <g key={i}>
              <rect x={cx(i) - 18} y="20" width="36" height="36" rx="6" className="p1614-n" />
              <text x={cx(i)} y="38" className="p1614-t">{ch}</text>
            </g>
          ))}
          {steps.map(s => (
            <g key={s.cls} className={`p1614-k ${s.cls}`}>
              <polygon points={`${cx(s.at) - 6},62 ${cx(s.at) + 6},62 ${cx(s.at)},70`} className="p1614-ptr" />
              <rect x={cx(s.at) - 18} y="20" width="36" height="36" rx="6" className="p1614-h" />
              <text x={cx(s.at)} y="38" className="p1614-t">{expr[s.at]}</text>
              <text x="150" y="102" className="p1614-r">depth {s.depth}   best {s.best}</text>
            </g>
          ))}
        </svg>
        <div className="p1614-caps">
          <div className="p1614-cap p1614-k p1614-k1">An open bracket raises the depth to 1, so the best becomes 1.</div>
          <div className="p1614-cap p1614-k p1614-k2">A second open bracket raises the depth to 2, so the best becomes 2.</div>
          <div className="p1614-cap p1614-k p1614-k3">A close bracket lowers the depth to 1; the best stays 2.</div>
          <div className="p1614-cap p1614-k p1614-k4">After the last close bracket the depth is 0 and the best is still 2.</div>
        </div>
        <div className="p1614-goal">Goal: the deepest point reached while scanning, which is the largest number of open brackets not yet closed.</div>
      </div>
    </>
  )
}
