// Overview visual: sort players by age, then pick a set whose scores never drop as age rises. Own wording; loops and stops under reduced motion.
const CSS = `.p1626-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1626-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1626-t{fill:var(--text);font-size:11px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1626-d{fill:var(--text-dim);font-size:10px;text-anchor:middle}
.p1626-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1626-bar{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1626-h{fill:color-mix(in srgb,var(--primary) 35%,transparent);stroke:var(--primary);stroke-width:1.5}
.p1626-drop{fill:color-mix(in srgb,var(--text-dim) 25%,transparent);stroke:var(--text-dim);stroke-width:1;stroke-dasharray:3 2}
.p1626-link{stroke:var(--primary);stroke-width:2}
.p1626-x{stroke:var(--text-dim);stroke-width:2}
.p1626-k{opacity:0}
.p1626-k1{animation:p1626-a 8s linear infinite}
.p1626-k2{animation:p1626-b 8s linear infinite}
.p1626-k3{animation:p1626-c 8s linear infinite}
.p1626-k4{animation:p1626-d 8s linear infinite}
.p1626-caps{display:grid;min-height:40px;text-align:center}
.p1626-cap{grid-area:1/1;font-size:12px}
.p1626-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1626-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1626-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1626-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1626-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1626-k{animation:none!important;opacity:0}.p1626-k4{opacity:1}}`

// Four players sorted by age: [age, score].
const players = [[1, 5], [2, 3], [3, 10], [4, 7]]
const base = 130
const bx = i => 60 + i * 70
const hgt = s => s * 8

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1626-wrap">
        <svg className="p1626-svg" viewBox="0 0 320 170" role="img" aria-label="Four bars by age, one per player, with heights showing scores; a chosen set rises in score as age rises">
          {players.map(([age, s], i) => (
            <g key={age}>
              <rect x={bx(i) - 20} y={base - hgt(s)} width="40" height={hgt(s)} className="p1626-bar" />
              <text x={bx(i)} y={base - hgt(s) - 10} className="p1626-r">{s}</text>
              <text x={bx(i)} y={base + 14} className="p1626-d">age {age}</text>
            </g>
          ))}
          <g className="p1626-k p1626-k1">
            <text x="160" y="160" className="p1626-d">sorted by age, bars show scores</text>
          </g>
          <g className="p1626-k p1626-k2">
            {[0, 2].map(i => (
              <rect key={i} x={bx(i) - 20} y={base - hgt(players[i][1])} width="40" height={hgt(players[i][1])} className="p1626-h" />
            ))}
            <line x1={bx(0) + 20} y1={base - hgt(5) - 20} x2={bx(2) - 20} y2={base - hgt(10) - 20} className="p1626-link" />
            <text x="160" y="160" className="p1626-d">age 1 (5) and age 3 (10) are legal together</text>
          </g>
          <g className="p1626-k p1626-k3">
            {[1, 3].map(i => (
              <g key={i}>
                <rect x={bx(i) - 20} y={base - hgt(players[i][1])} width="40" height={hgt(players[i][1])} className="p1626-drop" />
                <line x1={bx(i) - 16} y1={base - 8} x2={bx(i) + 16} y2={base - hgt(players[i][1]) + 8} className="p1626-x" />
              </g>
            ))}
            <text x="160" y="160" className="p1626-d">age 2 (3) and age 4 (7) each break the rule</text>
          </g>
          <g className="p1626-k p1626-k4">
            <text x="160" y="160" className="p1626-r">best team = 5 + 10 = 15</text>
          </g>
        </svg>
        <div className="p1626-caps">
          <div className="p1626-cap p1626-k p1626-k1">Sort the players by age so the team can be checked from youngest to oldest.</div>
          <div className="p1626-cap p1626-k p1626-k2">A team is legal when scores never fall as age rises; age 1 and age 3 fit.</div>
          <div className="p1626-cap p1626-k p1626-k3">Age 2 with score 3 cannot sit beside age 1 (score 5), and age 4 cannot follow age 3.</div>
          <div className="p1626-cap p1626-k p1626-k4">The largest legal total in this example is 15.</div>
        </div>
        <div className="p1626-goal">Goal: the largest total score of a team in which no younger player outscores an older one.</div>
      </div>
    </>
  )
}
