// Overview visual: backtracking over cuts that keeps pieces unique. Steps loop; reduced motion shows the final frame.
const CHARS = ['a', 'b', 'a']
const STEPS = [
  'Cut the string into pieces, keeping only pieces not yet used.',
  'Take a, then b, then a again: the second a is a duplicate, so reject it.',
  'Back up: take a, then ba. Both are unique, so two pieces.',
  'No split gives three unique pieces, so the best answer is 2.',
]
const GOAL = 'Goal: the largest number of unique pieces whose concatenation rebuilds the string.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1593-c${i}`, i, false)}.p1593-c${i}{animation:p1593-c${i} ${DUR}s linear infinite}${win(`p1593-s${i}`, i, CUM)}.p1593-s${i}{animation:p1593-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1593-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1593-svg{width:100%;max-width:340px;height:auto}
.p1593-caps{display:grid;text-align:center;min-height:38px}
.p1593-caps>*{grid-area:1/1}
.p1593-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1593-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1593-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1593-wrap">
        <svg viewBox="0 0 260 130" className="p1593-svg" role="img" aria-label="String a b a being cut into unique pieces">
          {CHARS.map((ch, i) => (
            <g key={i}>
              <rect x={40 + i * 60} y={24} width={44} height={36} rx={5} fill="var(--surface2)" stroke="var(--border)" />
              <text x={62 + i * 60} y={48} textAnchor="middle" fill="var(--text)" fontSize="16" fontFamily="monospace">{ch}</text>
            </g>
          ))}
          <g className="p1593-s0" />
          <g className="p1593-s1">
            <line x1="40" y1="72" x2="84" y2="72" stroke="var(--primary)" strokeWidth="3" />
            <line x1="100" y1="72" x2="144" y2="72" stroke="var(--primary)" strokeWidth="3" />
            <line x1="160" y1="72" x2="204" y2="72" stroke="var(--text-dim)" strokeWidth="3" strokeDasharray="4 3" />
            <text x="130" y="102" textAnchor="middle" fill="var(--text-dim)" fontSize="12">duplicate a: reject</text>
            <text x="130" y="120" textAnchor="middle" fill="var(--text-dim)" fontSize="12">seen: a, b</text>
          </g>
          <g className="p1593-s2">
            <line x1="40" y1="72" x2="84" y2="72" stroke="var(--primary)" strokeWidth="3" />
            <line x1="100" y1="72" x2="204" y2="72" stroke="var(--primary)" strokeWidth="3" />
            <text x="130" y="102" textAnchor="middle" fill="var(--primary)" fontSize="12">a, ba</text>
            <text x="130" y="120" textAnchor="middle" fill="var(--text-dim)" fontSize="12">2 unique pieces</text>
          </g>
          <g className="p1593-s3">
            <text x="130" y="112" textAnchor="middle" fill="var(--primary)" fontSize="14">best = 2 pieces</text>
          </g>
        </svg>
        <div className="p1593-caps">{STEPS.map((t, i) => <div key={i} className={`p1593-c${i}`}>{t}</div>)}</div>
        <div className="p1593-goal">{GOAL}</div>
      </div>
    </>
  )
}
