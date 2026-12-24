// Overview visual: nearest node to the right on the same level of a binary tree. Steps loop; reduced motion shows the final frame.
const NODES = [
  { id: 1, x: 130, y: 20 }, { id: 2, x: 70, y: 65 }, { id: 3, x: 190, y: 65 },
  { id: 4, x: 40, y: 115 }, { id: 5, x: 100, y: 115 }, { id: 6, x: 190, y: 115 },
]
const EDGES = [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]]
const POS = Object.fromEntries(NODES.map(n => [n.id, n]))
const STEPS = [
  'Look at the row of nodes on the same level as u, which is node 5.',
  'Find u on that row, here node 5.',
  'Scan rightward along the row for the first node after u.',
  'Node 6 is the nearest node to the right, so it is the answer.',
]
const GOAL = 'Goal: the node immediately to the right of u on the same level, or null if u is the rightmost.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1602-c${i}`, i, false)}.p1602-c${i}{animation:p1602-c${i} ${DUR}s linear infinite}${win(`p1602-s${i}`, i, CUM)}.p1602-s${i}{animation:p1602-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1602-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1602-svg{width:100%;max-width:320px;height:auto}
.p1602-caps{display:grid;text-align:center;min-height:38px}
.p1602-caps>*{grid-area:1/1}
.p1602-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1602-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1602-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1602-wrap">
        <svg viewBox="0 0 260 150" className="p1602-svg" role="img" aria-label="Binary tree with the row of u highlighted and its right neighbour">
          {EDGES.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={POS[a].x} y1={POS[a].y} x2={POS[b].x} y2={POS[b].y} stroke="var(--border)" strokeWidth="2" />
          ))}
          {NODES.map(n => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={14} fill="var(--surface2)" stroke="var(--border)" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fill="var(--text)" fontSize="13">{n.id}</text>
            </g>
          ))}
          <g className="p1602-s0">
            <rect x="8" y="98" width="244" height="34" rx="6" fill="none" stroke="var(--text-dim)" strokeDasharray="4 3" />
          </g>
          <g className="p1602-s1">
            <circle cx={100} cy={115} r={18} fill="none" stroke="var(--primary)" strokeWidth="3" />
          </g>
          <g className="p1602-s2">
            <line x1="118" y1="115" x2="172" y2="115" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 3" />
          </g>
          <g className="p1602-s3">
            <circle cx={190} cy={115} r={18} fill="none" stroke="var(--primary)" strokeWidth="3" />
            <text x="130" y="144" textAnchor="middle" fill="var(--primary)" fontSize="13">answer: node 6</text>
          </g>
        </svg>
        <div className="p1602-caps">{STEPS.map((t, i) => <div key={i} className={`p1602-c${i}`}>{t}</div>)}</div>
        <div className="p1602-goal">{GOAL}</div>
      </div>
    </>
  )
}
