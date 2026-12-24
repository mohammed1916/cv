// Overview visual: redistribute spaces evenly between words. Steps loop; reduced motion shows the final frame.
const WORDS = ['a', 'b', 'c']
const STEPS = [
  'Gather all five spaces into a pool; there are three words.',
  'Two gaps between words: 5 / 2 = 2 each, with 1 left over.',
  'Place two spaces in each gap between words.',
  'The leftover space goes at the end of the sentence.',
]
const GOAL = 'Goal: spread the spaces evenly between words, putting any extra spaces at the end.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1592-c${i}`, i, false)}.p1592-c${i}{animation:p1592-c${i} ${DUR}s linear infinite}${win(`p1592-s${i}`, i, CUM)}.p1592-s${i}{animation:p1592-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1592-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1592-svg{width:100%;max-width:340px;height:auto}
.p1592-caps{display:grid;text-align:center;min-height:38px}
.p1592-caps>*{grid-area:1/1}
.p1592-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1592-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1592-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1592-wrap">
        <svg viewBox="0 0 300 120" className="p1592-svg" role="img" aria-label="Three words with spaces spread evenly">
          {WORDS.map((w, i) => (
            <g key={i}>
              <rect x={30 + i * 80} y={60} width={50} height={30} rx={5} fill="var(--surface2)" stroke="var(--border)" />
              <text x={55 + i * 80} y={80} textAnchor="middle" fill="var(--text)" fontSize="15" fontFamily="monospace">{w}</text>
            </g>
          ))}
          <g className="p1592-s0">
            {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={60 + i * 20} cy={22} r={5} fill="var(--primary)" />)}
          </g>
          <g className="p1592-s1">
            <text x="150" y="112" textAnchor="middle" fill="var(--text-dim)" fontSize="12">5 / (3 - 1) = 2 each, remainder 1</text>
          </g>
          <g className="p1592-s2">
            {[90, 100, 170, 180].map(x => <circle key={x} cx={x} cy={75} r={4} fill="var(--primary)" />)}
          </g>
          <g className="p1592-s3">
            <circle cx={250} cy={75} r={4} fill="var(--primary)" />
            <text x="250" y="45" textAnchor="middle" fill="var(--primary)" fontSize="12">end</text>
          </g>
        </svg>
        <div className="p1592-caps">{STEPS.map((t, i) => <div key={i} className={`p1592-c${i}`}>{t}</div>)}</div>
        <div className="p1592-goal">{GOAL}</div>
      </div>
    </>
  )
}
