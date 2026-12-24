// Overview visual: folder depth under ./ and ../ moves, never above main. Steps loop; reduced motion shows the final frame.
const STEPS = [
  'Start in main: depth 0.',
  'x/ and y/ each go one folder deeper: depth 2.',
  'Two ../ pop back to main; a third ../ is ignored at main.',
  'z/ goes one folder deeper: depth 1, the answer.',
]
const GOAL = 'Goal: how many folders deep you are after all moves, never above main.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1598-c${i}`, i, false)}.p1598-c${i}{animation:p1598-c${i} ${DUR}s linear infinite}${win(`p1598-s${i}`, i, CUM)}.p1598-s${i}{animation:p1598-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1598-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1598-svg{width:100%;max-width:340px;height:auto}
.p1598-caps{display:grid;text-align:center;min-height:38px}
.p1598-caps>*{grid-area:1/1}
.p1598-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1598-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1598-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const Folder = ({ x, t, dim }) => (
  <g opacity={dim ? 0.4 : 1}>
    <rect x={x} y={40} width={60} height={30} rx={6} fill="var(--surface2)" stroke="var(--border)" />
    <text x={x + 30} y={60} textAnchor="middle" fill="var(--text)" fontSize="13" fontFamily="monospace">{t}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1598-wrap">
        <svg viewBox="0 0 300 115" className="p1598-svg" role="img" aria-label="Folder path starting at main with moves down and up">
          <Folder x={20} t="main" />
          <g className="p1598-s0">
            <text x="150" y="105" textAnchor="middle" fill="var(--text-dim)" fontSize="12">depth 0</text>
          </g>
          <g className="p1598-s1">
            <Folder x={100} t="x" />
            <Folder x={180} t="y" />
            <line x1="80" y1="55" x2="100" y2="55" stroke="var(--primary)" strokeWidth="2" />
            <line x1="160" y1="55" x2="180" y2="55" stroke="var(--primary)" strokeWidth="2" />
            <text x="150" y="105" textAnchor="middle" fill="var(--primary)" fontSize="12">depth 2</text>
          </g>
          <g className="p1598-s2">
            <Folder x={100} t="x" dim />
            <Folder x={180} t="y" dim />
            <text x="150" y="105" textAnchor="middle" fill="var(--text)" fontSize="12">../ ../ then clamp at main</text>
          </g>
          <g className="p1598-s3">
            <Folder x={100} t="z" />
            <line x1="80" y1="55" x2="100" y2="55" stroke="var(--primary)" strokeWidth="2" />
            <text x="150" y="105" textAnchor="middle" fill="var(--primary)" fontSize="12">depth 1: answer</text>
          </g>
        </svg>
        <div className="p1598-caps">{STEPS.map((t, i) => <div key={i} className={`p1598-c${i}`}>{t}</div>)}</div>
        <div className="p1598-goal">{GOAL}</div>
      </div>
    </>
  )
}
