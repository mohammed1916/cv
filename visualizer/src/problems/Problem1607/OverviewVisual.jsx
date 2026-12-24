// Overview visual: sellers with no sale in the target year, found by an anti-match. Steps loop; reduced motion shows the final frame.
const SELLERS = ['Ann', 'Ben', 'Cy', 'Dee']
const SOLD = ['Ann', 'Dee']
const STEPS = [
  'Sellers table: four people. Each one is a row to check.',
  'Sales table in the year: Ann and Dee have a sale.',
  'Cross them off: they match a sale, so they are removed.',
  'Ben and Cy have no sale. Return them sorted by name.',
]
const GOAL = 'Goal: list sellers with no sale in the year, sorted by name.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1607-c${i}`, i, false)}.p1607-c${i}{animation:p1607-c${i} ${DUR}s linear infinite}${win(`p1607-s${i}`, i, CUM)}.p1607-s${i}{animation:p1607-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1607-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1607-svg{width:100%;max-width:340px;height:auto}
.p1607-caps{display:grid;text-align:center;min-height:38px}
.p1607-caps>*{grid-area:1/1}
.p1607-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1607-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1607-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1607-wrap">
        <svg viewBox="0 0 280 150" className="p1607-svg" role="img" aria-label="Sellers list matched against a list of sales">
          <text x="30" y="20" fill="var(--text-dim)" fontSize="11">sellers</text>
          {SELLERS.map((n, i) => (
            <text key={n} x="30" y={42 + i * 22} fill="var(--text)" fontSize="13">{n}</text>
          ))}
          <text x="180" y="20" fill="var(--text-dim)" fontSize="11">sales in year</text>
          <g className="p1607-s0" />
          <g className="p1607-s1">
            {SOLD.map((n, i) => (
              <g key={n}>
                <rect x="170" y={30 + i * 26} width={80} height={20} rx={5} fill="var(--primary)" fillOpacity={0.3} />
                <text x="210" y={44 + i * 26} textAnchor="middle" fill="var(--text)" fontSize="12">{n}</text>
              </g>
            ))}
          </g>
          <g className="p1607-s2">
            {SELLERS.map((n, i) => SOLD.includes(n) && (
              <line key={n} x1="26" y1={38 + i * 22} x2="80" y2={38 + i * 22} stroke="var(--text-dim)" strokeWidth="2" />
            ))}
          </g>
          <g className="p1607-s3">
            {SELLERS.map((n, i) => !SOLD.includes(n) && (
              <rect key={n} x="22" y={26 + i * 22} width="60" height="22" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2" />
            ))}
            <text x="140" y="142" textAnchor="middle" fill="var(--primary)" fontSize="12">result: Ben, Cy</text>
          </g>
        </svg>
        <div className="p1607-caps">{STEPS.map((t, i) => <div key={i} className={`p1607-c${i}`}>{t}</div>)}</div>
        <div className="p1607-goal">{GOAL}</div>
      </div>
    </>
  )
}
