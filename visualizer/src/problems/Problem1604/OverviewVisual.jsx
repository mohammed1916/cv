// Overview visual: sliding window over one card's sorted times, flagging three uses within 60 minutes. Steps loop; reduced motion shows the final frame.
const TIMES = [100, 130, 150, 260]
const X = m => 20 + (m * 260) / 280
const STEPS = [
  'Sort each card by name, then by time, and read its use times.',
  'Three uses at 100, 130 and 150 minutes form a window of three.',
  'Last minus first: 150 - 100 = 50, which is within 60 minutes.',
  'Alert: this card is flagged. Sort flagged names in the output.',
]
const GOAL = 'Goal: every name whose card was used three or more times within a 60-minute span, sorted by name.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1604-c${i}`, i, false)}.p1604-c${i}{animation:p1604-c${i} ${DUR}s linear infinite}${win(`p1604-s${i}`, i, CUM)}.p1604-s${i}{animation:p1604-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1604-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1604-svg{width:100%;max-width:340px;height:auto}
.p1604-caps{display:grid;text-align:center;min-height:38px}
.p1604-caps>*{grid-area:1/1}
.p1604-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1604-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1604-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1604-wrap">
        <svg viewBox="0 0 300 110" className="p1604-svg" role="img" aria-label="Timeline of one card's uses with a three-use window highlighted">
          <line x1="20" y1="60" x2="280" y2="60" stroke="var(--border)" strokeWidth="2" />
          {TIMES.map(t => <circle key={t} cx={X(t)} cy={60} r={5} fill="var(--surface2)" stroke="var(--text-dim)" />)}
          <g className="p1604-s0">
            <text x="150" y="28" textAnchor="middle" fill="var(--text-dim)" fontSize="11">one card, times in order</text>
          </g>
          <g className="p1604-s1">
            <rect x={X(100) - 8} y={44} width={X(150) - X(100) + 16} height={32} rx={6} fill="none" stroke="var(--primary)" strokeWidth="2" />
            {[100, 130, 150].map(t => <circle key={t} cx={X(t)} cy={60} r={5} fill="var(--primary)" />)}
          </g>
          <g className="p1604-s2">
            <text x="150" y="28" textAnchor="middle" fill="var(--primary)" fontSize="12">150 - 100 = 50 is at most 60</text>
          </g>
          <g className="p1604-s3">
            <text x="150" y="28" textAnchor="middle" fill="var(--primary)" fontSize="13">alert: flag this card</text>
          </g>
          <text x="150" y="100" textAnchor="middle" fill="var(--text-dim)" fontSize="11">time in minutes</text>
        </svg>
        <div className="p1604-caps">{STEPS.map((t, i) => <div key={i} className={`p1604-c${i}`}>{t}</div>)}</div>
        <div className="p1604-goal">{GOAL}</div>
      </div>
    </>
  )
}
