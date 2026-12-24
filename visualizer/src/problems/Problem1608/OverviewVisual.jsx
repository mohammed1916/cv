// Overview visual: find x where exactly x values are at least x, by testing x from small to large. Steps loop; reduced motion shows the final frame.
const NUMS = [4, 4, 1, 1]
const STEPS = [
  'Test candidate x = 1, 2, 3, ... and count values that are at least x.',
  'x = 1: four values are at least 1. Count 4 is not 1, so keep going.',
  'x = 2: two values (the 4s) are at least 2. Count 2 equals x, so x = 2 matches.',
  'x = 3 and x = 4 give counts 2, which do not equal x. The answer is 2.',
]
const GOAL = 'Goal: the single x for which exactly x values are at least x, or -1 if none exists.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1608-c${i}`, i, false)}.p1608-c${i}{animation:p1608-c${i} ${DUR}s linear infinite}${win(`p1608-s${i}`, i, CUM)}.p1608-s${i}{animation:p1608-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1608-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1608-svg{width:100%;max-width:320px;height:auto}
.p1608-caps{display:grid;text-align:center;min-height:38px}
.p1608-caps>*{grid-area:1/1}
.p1608-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1608-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1608-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const BASE = 120
const H = v => v * 18
const LEVEL = x => BASE - x * 18

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1608-wrap">
        <svg viewBox="0 0 280 150" className="p1608-svg" role="img" aria-label="Bars for values 4, 4, 1, 1 with a candidate line for x">
          <line x1="20" y1={BASE} x2="260" y2={BASE} stroke="var(--border)" />
          {NUMS.map((v, i) => (
            <g key={i}>
              <rect x={40 + i * 55} y={BASE - H(v)} width={36} height={H(v)} rx={3} fill="var(--surface2)" stroke="var(--border)" />
              <text x={58 + i * 55} y={BASE + 16} textAnchor="middle" fill="var(--text-dim)" fontSize="12">{v}</text>
            </g>
          ))}
          <g className="p1608-s0" />
          <g className="p1608-s1">
            <line x1="20" y1={LEVEL(1)} x2="260" y2={LEVEL(1)} stroke="var(--text-dim)" strokeDasharray="4 3" />
            <text x="265" y={LEVEL(1) + 4} fill="var(--text-dim)" fontSize="11">x=1</text>
            <text x="130" y="144" textAnchor="middle" fill="var(--text-dim)" fontSize="12">count 4, too many</text>
          </g>
          <g className="p1608-s2">
            <line x1="20" y1={LEVEL(2)} x2="260" y2={LEVEL(2)} stroke="var(--primary)" strokeWidth="2" />
            <rect x={40} y={BASE - H(4)} width={36} height={H(4)} rx={3} fill="var(--primary)" fillOpacity={0.4} />
            <rect x={95} y={BASE - H(4)} width={36} height={H(4)} rx={3} fill="var(--primary)" fillOpacity={0.4} />
            <text x="130" y="144" textAnchor="middle" fill="var(--primary)" fontSize="12">count 2 = x: match</text>
          </g>
          <g className="p1608-s3">
            <text x="130" y="144" textAnchor="middle" fill="var(--primary)" fontSize="13">answer 2</text>
          </g>
        </svg>
        <div className="p1608-caps">{STEPS.map((t, i) => <div key={i} className={`p1608-c${i}`}>{t}</div>)}</div>
        <div className="p1608-goal">{GOAL}</div>
      </div>
    </>
  )
}
