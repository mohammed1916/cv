// Overview visual for Problem 3797: climb from the bottom row to the top row through dot cells, stepping to nearby cells within distance d.
const GOAL = 'Climb from the bottom row to the top through dot cells, stepping within distance d'

const GRID = [
  [0, 1, 0, 0],
  [1, 1, 0, 1],
  [0, 1, 0, 0],
  [0, 0, 1, 0],
]

export default function OverviewVisual() {
  const path = [[3, 2], [2, 1], [1, 1], [0, 1]]
  return (
    <div className="ov3797" role="img" aria-label={GOAL}>
      <style>{`
.ov3797{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3797 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3797 .cell{fill:var(--surface);stroke:var(--border)}
.ov3797 .dot{fill:var(--text-dim)}
.ov3797 .step{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3797-step 9s steps(1,end) infinite;opacity:.25}
.ov3797 .s1{animation-delay:0s}.ov3797 .s2{animation-delay:2s}.ov3797 .s3{animation-delay:4s}.ov3797 .s4{animation-delay:6s}
@keyframes ov3797-step{0%{opacity:.25}5%,20%{opacity:1}25%,100%{opacity:.25}}
.ov3797 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3797 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3797 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3797 *{animation:none!important}.ov3797 .step{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 180" aria-hidden="true">
        <text className="lbl" x="220" y="14">Dots are walkable; the climb uses steps of at most distance d</text>
        {GRID.map((row, r) => row.map((v, c) => (
          <rect key={r + '-' + c} className="cell" x={80 + c * 60} y={26 + r * 34} width="50" height="28" rx="4" />
        )))}
        {GRID.map((row, r) => row.map((v, c) => v ? (
          <circle key={'d' + r + '-' + c} className="dot" cx={105 + c * 60} cy={40 + r * 34} r="5" />
        ) : null))}
        {path.map(([r, c], i) => (
          <rect key={'p' + i} className={`step s${i + 1}`} x={80 + c * 60} y={26 + r * 34} width="50" height="28" rx="4" />
        ))}
        <text className="lbl" x="220" y="166">Path climbs one row at a time, through cells that hold a dot</text>
      </svg>
      <div className="cap">Each step moves to a nearby dot cell, climbing row by row to the top.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
