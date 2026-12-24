// Overview visual: pick transfer requests whose net change is zero for every building. Steps loop; reduced motion shows the final frame.
const B = { a: [40, 40], b: [130, 110], c: [220, 40] }
const STEPS = [
  'Three buildings, each a count of people. A request moves one person out and one in.',
  'Pick a to b, b to c and c to a: every building sends one and receives one.',
  'Adding a to c would make building a lose one net, so it is not allowed.',
  'Net change is zero everywhere: the answer is 3 requests.',
]
const GOAL = 'Goal: the most requests you can accept while every building ends with the same count it started with.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1601-c${i}`, i, false)}.p1601-c${i}{animation:p1601-c${i} ${DUR}s linear infinite}${win(`p1601-s${i}`, i, CUM)}.p1601-s${i}{animation:p1601-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1601-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1601-svg{width:100%;max-width:320px;height:auto}
.p1601-caps{display:grid;text-align:center;min-height:38px}
.p1601-caps>*{grid-area:1/1}
.p1601-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1601-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1601-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const Bld = ({ k, label }) => (
  <g>
    <circle cx={B[k][0]} cy={B[k][1]} r={16} fill="var(--surface2)" stroke="var(--border)" />
    <text x={B[k][0]} y={B[k][1] + 5} textAnchor="middle" fill="var(--text)" fontSize="13">{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1601-wrap">
        <svg viewBox="0 0 260 150" className="p1601-svg" role="img" aria-label="Three buildings linked by transfer requests">
          <line x1="40" y1="40" x2="220" y2="40" stroke="var(--border)" strokeDasharray="4 3" />
          <line x1="40" y1="40" x2="130" y2="110" stroke="var(--border)" />
          <line x1="130" y1="110" x2="220" y2="40" stroke="var(--border)" />
          <Bld k="a" label="a" />
          <Bld k="b" label="b" />
          <Bld k="c" label="c" />
          <g className="p1601-s0" />
          <g className="p1601-s1">
            <line x1="56" y1="50" x2="116" y2="100" stroke="var(--primary)" strokeWidth="3" />
            <line x1="144" y1="100" x2="206" y2="50" stroke="var(--primary)" strokeWidth="3" />
            <path d="M206 26 Q130 -10 56 26" fill="none" stroke="var(--primary)" strokeWidth="3" />
          </g>
          <g className="p1601-s2">
            <line x1="56" y1="36" x2="204" y2="36" stroke="var(--text)" strokeWidth="2" strokeDasharray="5 3" />
            <text x="130" y="142" textAnchor="middle" fill="var(--text)" fontSize="12">a would lose one net</text>
          </g>
          <g className="p1601-s3">
            <text x="130" y="142" textAnchor="middle" fill="var(--primary)" fontSize="13">answer: 3 requests</text>
          </g>
        </svg>
        <div className="p1601-caps">{STEPS.map((t, i) => <div key={i} className={`p1601-c${i}`}>{t}</div>)}</div>
        <div className="p1601-goal">{GOAL}</div>
      </div>
    </>
  )
}
