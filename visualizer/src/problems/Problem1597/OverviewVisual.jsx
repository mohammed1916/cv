// Overview visual: build an expression tree with a number stack and an operator stack. Steps loop; reduced motion shows the final frame.
const TOKENS = ['2', '*', '3', '+', '4']
const STEPS = [
  'Numbers go on a number stack; operators wait on an operator stack.',
  'The * is on the stack. The + that follows is lower, so * is popped first.',
  'Pop * with its two numbers: the subtree 2 * 3 is built.',
  'Push +, read 4: the root is + with children 2 * 3 and 4.',
]
const GOAL = 'Goal: a tree whose leaves are the numbers in order and whose operators respect precedence.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1597-c${i}`, i, false)}.p1597-c${i}{animation:p1597-c${i} ${DUR}s linear infinite}${win(`p1597-s${i}`, i, CUM)}.p1597-s${i}{animation:p1597-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1597-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1597-svg{width:100%;max-width:360px;height:auto}
.p1597-caps{display:grid;text-align:center;min-height:38px}
.p1597-caps>*{grid-area:1/1}
.p1597-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1597-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1597-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const Node = ({ x, y, t, hot }) => (
  <g>
    <circle cx={x} cy={y} r={13} fill="var(--surface2)" stroke={hot ? 'var(--primary)' : 'var(--border)'} strokeWidth={hot ? 3 : 1} />
    <text x={x} y={y + 5} textAnchor="middle" fill="var(--text)" fontSize="13">{t}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1597-wrap">
        <svg viewBox="0 0 300 175" className="p1597-svg" role="img" aria-label="Infix tokens 2 star 3 plus 4 flowing into two stacks and a tree">
          {TOKENS.map((t, i) => (
            <g key={i}>
              <rect x={20 + i * 52} y={6} width={36} height={26} rx={5} fill="var(--surface2)" stroke="var(--border)" />
              <text x={38 + i * 52} y={24} textAnchor="middle" fill="var(--text)" fontSize="13" fontFamily="monospace">{t}</text>
            </g>
          ))}
          <rect x="20" y="60" width="60" height="100" rx="6" fill="none" stroke="var(--border)" />
          <text x="50" y="172" textAnchor="middle" fill="var(--text-dim)" fontSize="10">numbers</text>
          <rect x="100" y="60" width="60" height="100" rx="6" fill="none" stroke="var(--border)" />
          <text x="130" y="172" textAnchor="middle" fill="var(--text-dim)" fontSize="10">operators</text>
          <g className="p1597-s0">
            <rect x="26" y="130" width="48" height="22" rx="4" fill="var(--primary)" fillOpacity={0.3} />
            <text x="50" y="145" textAnchor="middle" fill="var(--text)" fontSize="12">2 3 4</text>
          </g>
          <g className="p1597-s1">
            <rect x="106" y="130" width="48" height="22" rx="4" fill="var(--primary)" fillOpacity={0.3} />
            <text x="130" y="145" textAnchor="middle" fill="var(--text)" fontSize="12">*</text>
            <text x="200" y="100" fill="var(--text-dim)" fontSize="11">+ is lower</text>
          </g>
          <g className="p1597-s2">
            <line x1="190" y1="100" x2="170" y2="140" stroke="var(--border)" />
            <line x1="190" y1="100" x2="210" y2="140" stroke="var(--border)" />
            <Node x={190} y={100} t="*" hot />
            <Node x={170} y={150} t="2" />
            <Node x={210} y={150} t="3" />
          </g>
          <g className="p1597-s3">
            <line x1="240" y1="40" x2="190" y2="100" stroke="var(--border)" />
            <line x1="240" y1="40" x2="280" y2="100" stroke="var(--border)" />
            <line x1="190" y1="100" x2="170" y2="150" stroke="var(--border)" />
            <line x1="190" y1="100" x2="210" y2="150" stroke="var(--border)" />
            <Node x={240} y={40} t="+" hot />
            <Node x={190} y={100} t="*" />
            <Node x={280} y={100} t="4" />
            <Node x={170} y={150} t="2" />
            <Node x={210} y={150} t="3" />
          </g>
        </svg>
        <div className="p1597-caps">{STEPS.map((t, i) => <div key={i} className={`p1597-c${i}`}>{t}</div>)}</div>
        <div className="p1597-goal">{GOAL}</div>
      </div>
    </>
  )
}
