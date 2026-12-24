// Overview visual: centennial wheel profit per rotation. Steps loop; reduced motion shows the final frame.
const SEATS = [[160, 95], [100, 155], [40, 95], [100, 35]]
const STEPS = [
  'Each rotation, new customers join the queue, and up to four board.',
  'Rotation 1: 3 board. Profit 3 x 4 - 1 x 3 = 9.',
  'Rotation 2: 4 board, 2 wait. Total boarded 7, profit 28 - 6 = 22.',
  'Rotation 3 clears the queue: profit 44 - 9 = 35, the best so far.',
]
const GOAL = 'Goal: the number of rotations that maximises boarding revenue minus running cost.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1599-c${i}`, i, false)}.p1599-c${i}{animation:p1599-c${i} ${DUR}s linear infinite}${win(`p1599-s${i}`, i, CUM)}.p1599-s${i}{animation:p1599-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1599-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1599-svg{width:100%;max-width:340px;height:auto}
.p1599-caps{display:grid;text-align:center;min-height:38px}
.p1599-caps>*{grid-area:1/1}
.p1599-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1599-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1599-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

const Seat = ({ x, y, on }) => (
  <rect x={x - 7} y={y - 7} width={14} height={14} rx={3} fill={on ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1599-wrap">
        <svg viewBox="0 0 260 190" className="p1599-svg" role="img" aria-label="Wheel with four gondolas and a rotation counter">
          <circle cx={100} cy={95} r={60} fill="none" stroke="var(--border)" strokeWidth="2" />
          {SEATS.map(([x, y], i) => <Seat key={i} x={x} y={y} />)}
          <g className="p1599-s0">
            <text x="200" y="95" textAnchor="middle" fill="var(--text-dim)" fontSize="11">queue grows</text>
          </g>
          <g className="p1599-s1">
            {SEATS.slice(0, 3).map(([x, y], i) => <Seat key={i} x={x} y={y} on />)}
            <text x="200" y="60" textAnchor="middle" fill="var(--text)" fontSize="11">rotation 1</text>
            <text x="200" y="80" textAnchor="middle" fill="var(--primary)" fontSize="11">profit 9</text>
          </g>
          <g className="p1599-s2">
            {SEATS.map(([x, y], i) => <Seat key={i} x={x} y={y} on />)}
            <text x="200" y="60" textAnchor="middle" fill="var(--text)" fontSize="11">rotation 2</text>
            <text x="200" y="80" textAnchor="middle" fill="var(--primary)" fontSize="11">profit 22</text>
          </g>
          <g className="p1599-s3">
            {SEATS.map(([x, y], i) => <Seat key={i} x={x} y={y} on />)}
            <text x="200" y="60" textAnchor="middle" fill="var(--text)" fontSize="11">rotation 3</text>
            <text x="200" y="80" textAnchor="middle" fill="var(--primary)" fontSize="12">profit 35 (best)</text>
          </g>
        </svg>
        <div className="p1599-caps">{STEPS.map((t, i) => <div key={i} className={`p1599-c${i}`}>{t}</div>)}</div>
        <div className="p1599-goal">{GOAL}</div>
      </div>
    </>
  )
}
