// Overview visual: combine one member from each school list into every triplet. Own wording; loops and stops under reduced motion.
const CSS = `.p1623-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1623-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1623-t{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1623-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1623-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1623-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1623-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1623-link{stroke:var(--primary);stroke-width:1.8;fill:none}
.p1623-k{opacity:0}
.p1623-k1{animation:p1623-a 8s linear infinite}
.p1623-k2{animation:p1623-b 8s linear infinite}
.p1623-k3{animation:p1623-c 8s linear infinite}
.p1623-k4{animation:p1623-d 8s linear infinite}
.p1623-caps{display:grid;min-height:40px;text-align:center}
.p1623-cap{grid-area:1/1;font-size:12px}
.p1623-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1623-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1623-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1623-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1623-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1623-k{animation:none!important;opacity:0}.p1623-k4{opacity:1}}`

// Three invented rosters: school A has 2 members, school B has 1, school C has 2.
const A = [['A1', 60, 60], ['A2', 60, 100]]
const B = [['B1', 160, 80]]
const C = [['C1', 260, 60], ['C2', 260, 100]]

function Member({ label, x, y, lit = false }) {
  return (
    <g>
      <rect x={x - 25} y={y - 12} width="50" height="24" rx="5" className={lit ? 'p1623-h' : 'p1623-n'} />
      <text x={x} y={y} className="p1623-t">{label}</text>
    </g>
  )
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1623-wrap">
        <svg className="p1623-svg" viewBox="0 0 320 150" role="img" aria-label="Three school lists; lines join one member from each list into a triplet">
          <text x="60" y="22" className="p1623-d">school A</text>
          <text x="160" y="22" className="p1623-d">school B</text>
          <text x="260" y="22" className="p1623-d">school C</text>
          {A.map(([l, x, y]) => <Member key={l} label={l} x={x} y={y} />)}
          {B.map(([l, x, y]) => <Member key={l} label={l} x={x} y={y} />)}
          {C.map(([l, x, y]) => <Member key={l} label={l} x={x} y={y} />)}
          <g className="p1623-k p1623-k1">
            {A.map(([l, x, y]) => <Member key={l} label={l} x={x} y={y} lit />)}
            <text x="160" y="140" className="p1623-d">list A has 2 members</text>
          </g>
          <g className="p1623-k p1623-k2">
            {A.map(([l, x, y]) => <line key={l} x1={x + 25} y1={y} x2={B[0][1] - 25} y2={B[0][2]} className="p1623-link" />)}
            <text x="160" y="140" className="p1623-d">each A member pairs with the B member: 2 pairs</text>
          </g>
          <g className="p1623-k p1623-k3">
            {A.flatMap(([la, xa, ya]) => C.map(([lc, xc, yc]) => (
              <line key={la + lc} x1={xa + 25} y1={ya} x2={xc - 25} y2={yc} className="p1623-link" />
            )))}
            {C.map(([lc, xc, yc]) => <line key={'b' + lc} x1={B[0][1] + 25} y1={B[0][2]} x2={xc - 25} y2={yc} className="p1623-link" />)}
            <text x="160" y="140" className="p1623-d">each pair joins each C member: 2 x 1 x 2 triplets</text>
          </g>
          <g className="p1623-k p1623-k4">
            <text x="160" y="140" className="p1623-r">4 triplets, one member from each school</text>
          </g>
        </svg>
        <div className="p1623-caps">
          <div className="p1623-cap p1623-k p1623-k1">Start from the first school list and take each member as a candidate.</div>
          <div className="p1623-cap p1623-k p1623-k2">Pair each candidate with a member of the second list.</div>
          <div className="p1623-cap p1623-k p1623-k3">Extend every pair with each member of the third list to form a triplet.</div>
          <div className="p1623-cap p1623-k p1623-k4">Every combination appears once, giving four triplets.</div>
        </div>
        <div className="p1623-goal">Goal: list every triplet made of one member from each of the three schools.</div>
      </div>
    </>
  )
}
