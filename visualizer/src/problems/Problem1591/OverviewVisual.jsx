// Overview visual: paint order from bounding boxes. Steps loop; reduced motion shows the final frame.
const GRID = [[1, 1, 1], [1, 2, 1], [1, 1, 1]]
const STEPS = [
  'Each colour gets a bounding box: the smallest rectangle holding all its cells.',
  'Colour 2 sits inside colour 1, so colour 1 must be painted first.',
  'Paint 1 over the whole grid, then 2 over the centre cell.',
  'No colour must come before itself in a cycle, so the grid is printable.',
]
const GOAL = 'Goal: find a paint order where every colour stays visible, or detect that a cycle makes it impossible.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1591-c${i}`, i, false)}.p1591-c${i}{animation:p1591-c${i} ${DUR}s linear infinite}${win(`p1591-s${i}`, i, CUM)}.p1591-s${i}{animation:p1591-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1591-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1591-svg{width:100%;max-width:340px;height:auto}
.p1591-caps{display:grid;text-align:center;min-height:38px}
.p1591-caps>*{grid-area:1/1}
.p1591-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1591-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1591-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1591-wrap">
        <svg viewBox="0 0 280 150" className="p1591-svg" role="img" aria-label="3 by 3 grid with colour 2 inside colour 1">
          {GRID.flatMap((row, r) => row.map((v, c) => (
            <rect key={`${r}-${c}`} x={20 + c * 44} y={10 + r * 44} width={40} height={40} rx={4} fill={v === 2 ? 'var(--primary)' : 'var(--surface2)'} fillOpacity={v === 2 ? 0.45 : 1} stroke="var(--border)" />
          )))}
          <g className="p1591-s0">
            <rect x="16" y="6" width="132" height="132" fill="none" stroke="var(--text-dim)" strokeDasharray="4 3" />
            <rect x="64" y="54" width="40" height="40" fill="none" stroke="var(--primary)" strokeDasharray="3 2" />
          </g>
          <g className="p1591-s1">
            <text x="180" y="60" fill="var(--text)" fontSize="13">1 must be</text>
            <text x="180" y="78" fill="var(--text)" fontSize="13">painted first</text>
          </g>
          <g className="p1591-s2">
            <text x="180" y="60" fill="var(--primary)" fontSize="13">paint 1, then 2</text>
          </g>
          <g className="p1591-s3">
            <text x="180" y="60" fill="var(--primary)" fontSize="13">order exists</text>
            <text x="180" y="78" fill="var(--text-dim)" fontSize="12">no cycle</text>
          </g>
        </svg>
        <div className="p1591-caps">{STEPS.map((t, i) => <div key={i} className={`p1591-c${i}`}>{t}</div>)}</div>
        <div className="p1591-goal">{GOAL}</div>
      </div>
    </>
  )
}
