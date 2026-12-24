// Overview visual: check each level of a binary tree by depth parity. Steps loop; reduced motion shows the final frame.
const NODES = [
  { id: 1, x: 130, y: 25 }, { id: 10, x: 70, y: 80 }, { id: 4, x: 190, y: 80 },
  { id: 3, x: 40, y: 140 }, { id: 7, x: 100, y: 140 }, { id: 9, x: 190, y: 140 },
]
const EDGES = [[1, 10], [1, 4], [10, 3], [10, 7], [4, 9]]
const POS = Object.fromEntries(NODES.map(n => [n.id, n]))
const STEPS = [
  'Level 0 (even): the root 1 is odd, which is correct.',
  'Level 1 (odd): values 10 and 4 are even and decrease left to right.',
  'Level 2 (even): values 3, 7 and 9 are odd and increase left to right.',
  'Every level passes, so the tree is an Even-Odd tree: return true.',
]
const GOAL = 'Goal: check each level by depth parity: even levels hold increasing odd values, odd levels decreasing even values.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1609-c${i}`, i, false)}.p1609-c${i}{animation:p1609-c${i} ${DUR}s linear infinite}${win(`p1609-s${i}`, i, CUM)}.p1609-s${i}{animation:p1609-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1609-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1609-svg{width:100%;max-width:320px;height:auto}
.p1609-caps{display:grid;text-align:center;min-height:38px}
.p1609-caps>*{grid-area:1/1}
.p1609-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1609-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1609-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

// Level bands: y centre of each depth row
const BAND = [25, 80, 140]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1609-wrap">
        <svg viewBox="0 0 260 165" className="p1609-svg" role="img" aria-label="Binary tree with rows checked for parity rules">
          {EDGES.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={POS[a].x} y1={POS[a].y} x2={POS[b].x} y2={POS[b].y} stroke="var(--border)" strokeWidth="2" />
          ))}
          {NODES.map(n => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={14} fill="var(--surface2)" stroke="var(--border)" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fill="var(--text)" fontSize="13">{n.id}</text>
            </g>
          ))}
          {BAND.map((y, lvl) => (
            <g key={lvl} className={`p1609-s${lvl}`}>
              <rect x="6" y={y - 17} width="248" height="34" rx="6" fill="none" stroke="var(--primary)" strokeDasharray="4 3" />
            </g>
          ))}
          <g className="p1609-s3">
            <text x="130" y="162" textAnchor="middle" fill="var(--primary)" fontSize="13">all levels pass: true</text>
          </g>
        </svg>
        <div className="p1609-caps">{STEPS.map((t, i) => <div key={i} className={`p1609-c${i}`}>{t}</div>)}</div>
        <div className="p1609-goal">{GOAL}</div>
      </div>
    </>
  )
}
