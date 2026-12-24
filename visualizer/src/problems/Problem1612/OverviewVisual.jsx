// Overview visual: two sum trees are compared by tallying their leaf letters. Own wording; loops and stops under reduced motion.
const CSS = `.p1612-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1612-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1612-t{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1612-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1612-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1612-leaf{fill:var(--surface2);stroke:var(--text-dim);stroke-width:1}
.p1612-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1612-e{stroke:var(--border);stroke-width:1.2;fill:none}
.p1612-k{opacity:0}
.p1612-k1{animation:p1612-a 8s linear infinite}
.p1612-k2{animation:p1612-b 8s linear infinite}
.p1612-k3{animation:p1612-c 8s linear infinite}
.p1612-k4{animation:p1612-d 8s linear infinite}
.p1612-caps{display:grid;min-height:40px;text-align:center}
.p1612-cap{grid-area:1/1;font-size:12px}
.p1612-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1612-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1612-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1612-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1612-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1612-k{animation:none!important;opacity:0}.p1612-k4{opacity:1}}`

// Tree 1: (x + (y + x)). Tree 2: (x + (y + x)) written in another shape.
const edges = [[80, 22, 40, 62], [80, 22, 110, 62], [40, 62, 20, 110], [40, 62, 60, 110],
  [250, 22, 210, 62], [250, 22, 290, 62], [290, 62, 270, 110], [290, 62, 310, 110]]

const leaves = [
  { x: 110, y: 62, t: 'x', k: 1 }, { x: 20, y: 110, t: 'y', k: 1 }, { x: 60, y: 110, t: 'x', k: 1 },
  { x: 210, y: 62, t: 'x', k: 2 }, { x: 270, y: 110, t: 'y', k: 2 }, { x: 310, y: 110, t: 'x', k: 2 },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1612-wrap">
        <svg className="p1612-svg" viewBox="0 0 330 170" role="img" aria-label="Two expression trees with plus nodes and letter leaves, tallied into counts">
          {edges.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="p1612-e" />)}
          {[[80, 22], [40, 62], [250, 22], [290, 62]].map(([x, y], i) => (
            <g key={i}><circle cx={x} cy={y} r="10" className="p1612-n" /><text x={x} y={y} className="p1612-t">+</text></g>
          ))}
          {leaves.map((l, i) => (
            <g key={i}>
              <circle cx={l.x} cy={l.y} r="10" className="p1612-leaf" />
              <text x={l.x} y={l.y} className="p1612-t">{l.t}</text>
              <g className={`p1612-k p1612-k${l.k === 1 ? 1 : 2}`}>
                <circle cx={l.x} cy={l.y} r="13" className="p1612-h" />
              </g>
            </g>
          ))}
          <g className="p1612-k p1612-k1"><text x="80" y="148" className="p1612-d">tree 1 leaves: x 2, y 1</text></g>
          <g className="p1612-k p1612-k2"><text x="250" y="148" className="p1612-d">tree 2 leaves: x 2, y 1</text></g>
          <g className="p1612-k p1612-k3"><text x="165" y="150" className="p1612-t">x: 2 - 2 = 0   y: 1 - 1 = 0</text></g>
          <g className="p1612-k p1612-k4"><text x="165" y="150" className="p1612-t">every count is 0</text></g>
        </svg>
        <div className="p1612-caps">
          <div className="p1612-cap p1612-k p1612-k1">Walk the first tree and tally its leaves: x twice, y once.</div>
          <div className="p1612-cap p1612-k p1612-k2">Walk the second tree and subtract its leaves from the same tally.</div>
          <div className="p1612-cap p1612-k p1612-k3">Each letter's net count is compared, with the plus shapes ignored.</div>
          <div className="p1612-cap p1612-k p1612-k4">All net counts are zero, so the two trees are equivalent.</div>
        </div>
        <div className="p1612-goal">Goal: say yes exactly when both trees use every variable the same number of times.</div>
      </div>
    </>
  )
}
