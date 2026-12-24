// Overview visual: greedy fill of a matrix from its row and column totals. Cells accumulate; reduced motion shows the final frame.
const ROW = [3, 5, 2]
const COL = [4, 4, 2]
const FILL = [{ r: 0, c: 0, v: 3 }, { r: 1, c: 0, v: 1 }, { r: 1, c: 1, v: 4 }, { r: 2, c: 2, v: 2 }]
const STEPS = [
  'Row totals 3, 5, 2 down the side; column totals 4, 4, 2 across the top.',
  'Top-left gets min(3, 4) = 3. Row 1 is done and column 1 has 1 left.',
  'Row 2 needs 5: 1 goes under column 1, then 4 fills the middle, using up column 2.',
  'The last cell takes 2. Every row and column now matches its total.',
]
const GOAL = 'Goal: fill the grid so each row and column adds up to its total, with no negative cells.'
const N = STEPS.length
const DUR = 14
const CUM = true
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1605-c${i}`, i, false)}.p1605-c${i}{animation:p1605-c${i} ${DUR}s linear infinite}${win(`p1605-s${i}`, i, CUM)}.p1605-s${i}{animation:p1605-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1605-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1605-svg{width:100%;max-width:300px;height:auto}
.p1605-caps{display:grid;text-align:center;min-height:38px}
.p1605-caps>*{grid-area:1/1}
.p1605-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1605-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1605-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const cx = c => 70 + c * 50
const cy = r => 52 + r * 36

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1605-wrap">
        <svg viewBox="0 0 230 160" className="p1605-svg" role="img" aria-label="3 by 3 matrix filled from row and column totals">
          {COL.map((v, c) => <text key={c} x={cx(c) + 22} y={38} textAnchor="middle" fill="var(--text-dim)" fontSize="12">{v}</text>)}
          {ROW.map((v, r) => <text key={r} x={44} y={cy(r) + 19} textAnchor="end" fill="var(--text-dim)" fontSize="12">{v}</text>)}
          {ROW.flatMap((_, r) => COL.map((_, c) => (
            <rect key={`${r}-${c}`} x={cx(c)} y={cy(r)} width={44} height={30} rx={4} fill="var(--surface2)" stroke="var(--border)" />
          )))}
          {[[0], [1, 2], [3]].map((group, s) => (
            <g key={s} className={`p1605-s${s + 1}`}>
              {group.map(k => {
                const f = FILL[k]
                return (
                  <g key={k}>
                    <rect x={cx(f.c)} y={cy(f.r)} width={44} height={30} rx={4} fill="var(--primary)" fillOpacity={0.35} />
                    <text x={cx(f.c) + 22} y={cy(f.r) + 20} textAnchor="middle" fill="var(--text)" fontSize="14">{f.v}</text>
                  </g>
                )
              })}
              {s === 2 && <text x="115" y="150" textAnchor="middle" fill="var(--primary)" fontSize="12">all sums match</text>}
            </g>
          ))}
        </svg>
        <div className="p1605-caps">{STEPS.map((t, i) => <div key={i} className={`p1605-c${i}`}>{t}</div>)}</div>
        <div className="p1605-goal">{GOAL}</div>
      </div>
    </>
  )
}
