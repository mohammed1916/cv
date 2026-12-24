// Overview visual: remove the shortest block whose sum fixes the remainder. Steps loop; reduced motion shows the final frame.
const NUMS = [3, 1, 4, 2]
const STEPS = [
  'The total 10 leaves remainder 4 when divided by 6.',
  'We need a block whose sum also leaves remainder 4.',
  'The single value 4 matches, and it is the shortest such block.',
  'Remove it: 3 + 1 + 2 = 6, which divides by 6.',
]
const GOAL = 'Goal: remove the shortest block so the remaining sum divides by p.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1590-c${i}`, i, false)}.p1590-c${i}{animation:p1590-c${i} ${DUR}s linear infinite}${win(`p1590-s${i}`, i, CUM)}.p1590-s${i}{animation:p1590-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1590-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1590-svg{width:100%;max-width:340px;height:auto}
.p1590-caps{display:grid;text-align:center;min-height:38px}
.p1590-caps>*{grid-area:1/1}
.p1590-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1590-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1590-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1590-wrap">
        <svg viewBox="0 0 280 110" className="p1590-svg" role="img" aria-label="Array 3,1,4,2 with the single 4 removed">
          {NUMS.map((v, i) => (
            <g key={i}>
              <rect x={20 + i * 60} y={20} width={48} height={44} rx={6} fill="var(--surface2)" stroke="var(--border)" />
              <text x={44 + i * 60} y={47} textAnchor="middle" fill="var(--text)" fontSize="15" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <g className="p1590-s0" />
          <g className="p1590-s1">
            <rect x="14" y="12" width="252" height="60" rx="8" fill="none" stroke="var(--text-dim)" strokeDasharray="4 3" />
            <text x="140" y="100" textAnchor="middle" fill="var(--text-dim)" fontSize="12">total 10, mod 6 = 4</text>
          </g>
          <g className="p1590-s2">
            <rect x="136" y="14" width="56" height="56" rx="8" fill="none" stroke="var(--primary)" strokeWidth="3" />
          </g>
          <g className="p1590-s3">
            <line x1="142" y1="24" x2="186" y2="56" stroke="var(--text-dim)" strokeWidth="2" />
            <text x="140" y="100" textAnchor="middle" fill="var(--primary)" fontSize="13">3 + 1 + 2 = 6 (divisible)</text>
          </g>
        </svg>
        <div className="p1590-caps">{STEPS.map((t, i) => <div key={i} className={`p1590-c${i}`}>{t}</div>)}</div>
        <div className="p1590-goal">{GOAL}</div>
      </div>
    </>
  )
}
