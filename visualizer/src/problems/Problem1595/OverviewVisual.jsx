// Overview visual: cheapest cross edges covering both groups. Steps loop; reduced motion shows the final frame.
const STEPS = [
  'Every point on each side needs at least one edge to the other side.',
  'Cheapest edge from each left point: A to X costs 1, B to Y costs 1.',
  'Both right points X and Y are now covered, so no extra edges are needed.',
  'Total cost 1 + 1 = 2.',
]
const GOAL = 'Goal: the cheapest set of cross edges so every point on both sides has at least one.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1595-c${i}`, i, false)}.p1595-c${i}{animation:p1595-c${i} ${DUR}s linear infinite}${win(`p1595-s${i}`, i, CUM)}.p1595-s${i}{animation:p1595-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1595-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1595-svg{width:100%;max-width:320px;height:auto}
.p1595-caps{display:grid;text-align:center;min-height:38px}
.p1595-caps>*{grid-area:1/1}
.p1595-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1595-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1595-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const LEFT = [{ n: 'A', x: 40, y: 30 }, { n: 'B', x: 40, y: 100 }]
const RIGHT = [{ n: 'X', x: 180, y: 30 }, { n: 'Y', x: 180, y: 100 }]
const EDGES = [
  { a: 0, b: 0, cost: 1, lx: 110, ly: 18, hot: true },
  { a: 0, b: 1, cost: 4, lx: 150, ly: 70 },
  { a: 1, b: 0, cost: 2, lx: 70, ly: 72 },
  { a: 1, b: 1, cost: 1, lx: 110, ly: 112, hot: true },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1595-wrap">
        <svg viewBox="0 0 220 130" className="p1595-svg" role="img" aria-label="Two groups of two points with costed cross edges">
          {EDGES.map((e, i) => {
            const l = LEFT[e.a], r = RIGHT[e.b]
            return (
              <g key={i}>
                <line x1={l.x} y1={l.y} x2={r.x} y2={r.y} stroke="var(--border)" strokeWidth="2" />
                <text x={e.lx} y={e.ly} textAnchor="middle" fill="var(--text-dim)" fontSize="12">{e.cost}</text>
              </g>
            )
          })}
          {[...LEFT, ...RIGHT].map(p => (
            <g key={p.n}>
              <circle cx={p.x} cy={p.y} r={14} fill="var(--surface2)" stroke="var(--border)" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="var(--text)" fontSize="13">{p.n}</text>
            </g>
          ))}
          <g className="p1595-s0" />
          <g className="p1595-s1">
            {EDGES.filter(e => e.hot).map((e, i) => {
              const l = LEFT[e.a], r = RIGHT[e.b]
              return <line key={i} x1={l.x} y1={l.y} x2={r.x} y2={r.y} stroke="var(--primary)" strokeWidth="3" />
            })}
          </g>
          <g className="p1595-s2">
            <circle cx={180} cy={30} r={20} fill="none" stroke="var(--primary)" strokeDasharray="3 2" />
            <circle cx={180} cy={100} r={20} fill="none" stroke="var(--primary)" strokeDasharray="3 2" />
            <text x="110" y="128" textAnchor="middle" fill="var(--primary)" fontSize="12">X and Y covered</text>
          </g>
          <g className="p1595-s3">
            <text x="110" y="128" textAnchor="middle" fill="var(--primary)" fontSize="13">total = 2</text>
          </g>
        </svg>
        <div className="p1595-caps">{STEPS.map((t, i) => <div key={i} className={`p1595-c${i}`}>{t}</div>)}</div>
        <div className="p1595-goal">{GOAL}</div>
      </div>
    </>
  )
}
