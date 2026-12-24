// Overview visual: 2x2 letter grid, joins between equal neighbours, a join inside one set closes a cycle. Own grid.
const P = 'p1559'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:340px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const CELLS = [[60, 40], [160, 40], [60, 130], [160, 130]]
const JOINS = [
  { a: 0, b: 1, k: 1 },
  { a: 0, b: 2, k: 2 },
  { a: 1, b: 3, k: 3 },
  { a: 2, b: 3, k: 3 },
]
const STEPS = [
  'Every cell holds the letter a and starts as its own set.',
  'Join the top-left cell with its right neighbour: both are a, so they share one set.',
  'Join it with the cell below. The set now holds three cells.',
  'The top-right and bottom-left cells are already in one set. Joining bottom-right closes a loop: cycle found.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 240 180" role="img" aria-label="2 by 2 grid of letter a with joins forming a cycle">
          {JOINS.map(j => {
            const [x1, y1] = CELLS[j.a]
            const [x2, y2] = CELLS[j.b]
            return <line key={`${j.a}-${j.b}`} className={`${P}-hl`} style={at(j.k)} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--primary)" strokeWidth="5" />
          })}
          {CELLS.map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="20" fill="var(--surface2)" stroke="var(--border)" />
              <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fill="var(--text)">a</text>
            </g>
          ))}
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: a join between two cells already in one set means a cycle.</div>
      </div>
    </>
  )
}
