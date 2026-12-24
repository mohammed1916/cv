// Overview visual: postfix tokens are pushed on a stack; each operator pops two values and pushes the result. Own wording; loops and stops under reduced motion.
const CSS = `.p1628-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1628-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1628-t{fill:var(--text);font-size:13px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1628-d{fill:var(--text-dim);font-size:11px;text-anchor:start}
.p1628-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:start}
.p1628-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1628-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1628-gone{fill:none;stroke:var(--text-dim);stroke-width:1;stroke-dasharray:3 3}
.p1628-k{opacity:0}
.p1628-k1{animation:p1628-a 8s linear infinite}
.p1628-k2{animation:p1628-b 8s linear infinite}
.p1628-k3{animation:p1628-c 8s linear infinite}
.p1628-k4{animation:p1628-d 8s linear infinite}
.p1628-caps{display:grid;min-height:40px;text-align:center}
.p1628-cap{grid-area:1/1;font-size:12px}
.p1628-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1628-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1628-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1628-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1628-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1628-k{animation:none!important;opacity:0}.p1628-k4{opacity:1}}`

// Stack drawn bottom-up from y = 140; values listed bottom first.
const BX = 90
const slot = i => 140 - i * 30
function Stack({ items, hi = -1 }) {
  return items.map((v, i) => (
    <g key={i}>
      <rect x={BX - 30} y={slot(i) - 12} width="60" height="24" rx="5" className={i === hi ? 'p1628-h' : 'p1628-n'} />
      <text x={BX} y={slot(i)} className="p1628-t">{v}</text>
    </g>
  ))
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1628-wrap">
        <svg className="p1628-svg" viewBox="0 0 300 160" role="img" aria-label="A stack evaluating the postfix tokens 3 4 plus 2 times, ending with 14">
          <text x="10" y="14" className="p1628-r">tokens: 3  4  +  2  *</text>
          <line x1="50" y1="146" x2="130" y2="146" className="p1628-gone" />
          <g className="p1628-k p1628-k1">
            <Stack items={[3, 4]} hi={1} />
            <text x="160" y="90" className="p1628-d">push 3, push 4</text>
          </g>
          <g className="p1628-k p1628-k2">
            <Stack items={[7]} hi={0} />
            <text x="160" y="90" className="p1628-d">+ pops 4 and 3,</text>
            <text x="160" y="106" className="p1628-d">pushes 3 + 4 = 7</text>
          </g>
          <g className="p1628-k p1628-k3">
            <Stack items={[14]} hi={0} />
            <text x="160" y="90" className="p1628-d">push 2, then * pops 2 and 7,</text>
            <text x="160" y="106" className="p1628-d">pushes 7 * 2 = 14</text>
          </g>
          <g className="p1628-k p1628-k4">
            <Stack items={[14]} hi={0} />
            <text x="160" y="90" className="p1628-r">root value = 14</text>
          </g>
        </svg>
        <div className="p1628-caps">
          <div className="p1628-cap p1628-k p1628-k1">Numbers wait on the stack until an operator needs them.</div>
          <div className="p1628-cap p1628-k p1628-k2">The plus takes the two top values, in order, and pushes their sum.</div>
          <div className="p1628-cap p1628-k p1628-k3">The times takes the 2 and the 7 and pushes 14; the stack now holds one value.</div>
          <div className="p1628-cap p1628-k p1628-k4">That last value is the root of the expression tree, so the result is 14.</div>
        </div>
        <div className="p1628-goal">Goal: build the expression tree from postfix tokens and evaluate it, one operator at a time.</div>
      </div>
    </>
  )
}
