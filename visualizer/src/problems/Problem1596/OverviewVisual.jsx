// Overview visual: group orders by customer and product, then keep the top product per customer. Steps loop; reduced motion shows the final frame.
const ROWS = [
  { label: 'c1 p1', count: 2, y: 36, top: true },
  { label: 'c1 p2', count: 2, y: 60, top: true },
  { label: 'c1 p3', count: 1, y: 84, top: false },
  { label: 'c2 p3', count: 3, y: 116, top: true },
]
const STEPS = [
  'Join orders to products, then group by customer and product.',
  'Count the orders in each customer and product pair.',
  'For each customer, keep the highest count; ties keep every product.',
  'Sort by product id within each customer and return the result.',
]
const GOAL = 'Goal: for each customer, the product or products ordered most often, sorted by product id.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1596-c${i}`, i, false)}.p1596-c${i}{animation:p1596-c${i} ${DUR}s linear infinite}${win(`p1596-s${i}`, i, CUM)}.p1596-s${i}{animation:p1596-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1596-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1596-svg{width:100%;max-width:340px;height:auto}
.p1596-caps{display:grid;text-align:center;min-height:38px}
.p1596-caps>*{grid-area:1/1}
.p1596-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1596-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1596-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const BARS = (show) => ROWS.map(r => (
  <g key={r.label}>
    <rect x={100} y={r.y - 10} width={r.count * 24} height={12} rx={3} fill="var(--primary)" fillOpacity={0.5} />
    <text x={100 + r.count * 24 + 6} y={r.y} fill="var(--text)" fontSize="11">{show ? r.count : ''}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1596-wrap">
        <svg viewBox="0 0 300 150" className="p1596-svg" role="img" aria-label="Order counts grouped by customer and product">
          <text x="20" y="14" fill="var(--text-dim)" fontSize="11">orders grouped by customer and product</text>
          {ROWS.map(r => (
            <text key={r.label} x="20" y={r.y} fill="var(--text)" fontSize="13" fontFamily="monospace">{r.label}</text>
          ))}
          <g className="p1596-s0" />
          <g className="p1596-s1">{BARS(true)}</g>
          <g className="p1596-s2">
            {ROWS.filter(r => r.top).map(r => (
              <rect key={r.label} x={96} y={r.y - 14} width={r.count * 24 + 10} height={20} rx={4} fill="none" stroke="var(--primary)" strokeWidth="2" />
            ))}
          </g>
          <g className="p1596-s3">
            <text x="20" y="140" fill="var(--primary)" fontSize="12">c1: p1, p2    c2: p3</text>
          </g>
        </svg>
        <div className="p1596-caps">{STEPS.map((t, i) => <div key={i} className={`p1596-c${i}`}>{t}</div>)}</div>
        <div className="p1596-goal">{GOAL}</div>
      </div>
    </>
  )
}
