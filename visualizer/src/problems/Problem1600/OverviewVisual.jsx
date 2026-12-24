// Overview visual: births build a family tree, deaths mark nodes, and the order is a preorder walk that skips the dead. Steps loop; reduced motion shows the final frame.
const STEPS = [
  'Start with the king alone at the top.',
  'birth(K, A), birth(K, B), birth(A, C): each child joins the end of its parent list.',
  'death(A): A stays in the tree but is marked dead.',
  'Preorder walk: K, then A (dead, skipped), then C, then B. Order: K, C, B.',
]
const GOAL = 'Goal: the inheritance order is a preorder walk of the family tree that skips anyone who has died.'
const N = STEPS.length
const DUR = 14
const CUM = true
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1600-c${i}`, i, false)}.p1600-c${i}{animation:p1600-c${i} ${DUR}s linear infinite}${win(`p1600-s${i}`, i, CUM)}.p1600-s${i}{animation:p1600-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1600-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1600-svg{width:100%;max-width:320px;height:auto}
.p1600-caps{display:grid;text-align:center;min-height:38px}
.p1600-caps>*{grid-area:1/1}
.p1600-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1600-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1600-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const Node = ({ x, y, t, dead }) => (
  <g>
    <circle cx={x} cy={y} r={14} fill="var(--surface2)" stroke={dead ? 'var(--text-dim)' : 'var(--primary)'} strokeWidth="2" />
    <text x={x} y={y + 5} textAnchor="middle" fill={dead ? 'var(--text-dim)' : 'var(--text)'} fontSize="13">{t}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1600-wrap">
        <svg viewBox="0 0 260 180" className="p1600-svg" role="img" aria-label="Family tree with king K, children A and B, and grandchild C">
          <Node x={130} y={25} t="K" />
          <g className="p1600-s1">
            <line x1="130" y1="25" x2="70" y2="90" stroke="var(--border)" strokeWidth="2" />
            <line x1="130" y1="25" x2="190" y2="90" stroke="var(--border)" strokeWidth="2" />
            <line x1="70" y1="90" x2="70" y2="150" stroke="var(--border)" strokeWidth="2" />
            <Node x={70} y={90} t="A" />
            <Node x={190} y={90} t="B" />
            <Node x={70} y={150} t="C" />
          </g>
          <g className="p1600-s2">
            <Node x={70} y={90} t="A" dead />
            <line x1="58" y1="78" x2="82" y2="102" stroke="var(--text-dim)" strokeWidth="2" />
            <text x="112" y="94" fill="var(--text-dim)" fontSize="11">dead</text>
          </g>
          <g className="p1600-s3">
            <text x="130" y="176" textAnchor="middle" fill="var(--primary)" fontSize="13">order: K, C, B</text>
          </g>
        </svg>
        <div className="p1600-caps">{STEPS.map((t, i) => <div key={i} className={`p1600-c${i}`}>{t}</div>)}</div>
        <div className="p1600-goal">{GOAL}</div>
      </div>
    </>
  )
}
