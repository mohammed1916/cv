// Overview visual: right and down paths with signed products. Steps loop; reduced motion shows the final frame.
const CELLS = [[-1, -2], [3, 4]]
const POS = [[20, 20], [100, 20], [20, 90], [100, 90]]
const STEPS = [
  'Walk from top-left to bottom-right, moving only right or down.',
  'Path A: right then down gives -1 x -2 x 4 = 8, a positive product.',
  'Path B: down then right gives -1 x 3 x 4 = -12, a negative product.',
  'Track the largest and smallest product per cell, since a negative can flip sign.',
]
const GOAL = 'Goal: the largest product along any right or down path, or -1 if it stays negative.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1594-c${i}`, i, false)}.p1594-c${i}{animation:p1594-c${i} ${DUR}s linear infinite}${win(`p1594-s${i}`, i, CUM)}.p1594-s${i}{animation:p1594-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1594-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1594-svg{width:100%;max-width:300px;height:auto}
.p1594-caps{display:grid;text-align:center;min-height:38px}
.p1594-caps>*{grid-area:1/1}
.p1594-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1594-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1594-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1594-wrap">
        <svg viewBox="0 0 170 150" className="p1594-svg" role="img" aria-label="2 by 2 grid with values -1, -2, 3, 4">
          {CELLS.flatMap((row, r) => row.map((v, c) => {
            const [x, y] = POS[r * 2 + c]
            return (
              <g key={`${r}-${c}`}>
                <rect x={x} y={y} width={60} height={48} rx={6} fill="var(--surface2)" stroke="var(--border)" />
                <text x={x + 30} y={y + 29} textAnchor="middle" fill="var(--text)" fontSize="15" fontFamily="monospace">{v}</text>
              </g>
            )
          }))}
          <g className="p1594-s0" />
          <g className="p1594-s1">
            <path d="M50 44 H130 V114" fill="none" stroke="var(--primary)" strokeWidth="3" />
            <text x="85" y="140" textAnchor="middle" fill="var(--primary)" fontSize="12">-1 x -2 x 4 = 8</text>
          </g>
          <g className="p1594-s2">
            <path d="M50 44 V114 H130" fill="none" stroke="var(--text-dim)" strokeWidth="3" strokeDasharray="5 3" />
            <text x="85" y="140" textAnchor="middle" fill="var(--text-dim)" fontSize="12">-1 x 3 x 4 = -12</text>
          </g>
          <g className="p1594-s3">
            <text x="85" y="140" textAnchor="middle" fill="var(--primary)" fontSize="13">answer 8</text>
          </g>
        </svg>
        <div className="p1594-caps">{STEPS.map((t, i) => <div key={i} className={`p1594-c${i}`}>{t}</div>)}</div>
        <div className="p1594-goal">{GOAL}</div>
      </div>
    </>
  )
}
