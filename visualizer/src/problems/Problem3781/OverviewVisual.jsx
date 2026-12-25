// Overview visual for Problem 3781: ones move only left in order, so a table of best scores over each reachable target position finds the answer.
const GOAL = 'Move ones only leftward in order, using a table of best scores per reachable target'

const ONES = [2, 5, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3781" role="img" aria-label={GOAL}>
      <style>{`
.ov3781{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3781 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3781 .cell{fill:var(--surface);stroke:var(--border)}
.ov3781 .one{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3781 .slide{animation:ov3781-slide 8s steps(1,end) infinite}
@keyframes ov3781-slide{0%{transform:translateX(0)}50%{transform:translateX(-40px)}100%{transform:translateX(0)}}
.ov3781 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3781 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3781 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3781 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3781 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Positions 0 to 6; ones stand at 2, 5, 6 and may only move left</text>
        {Array.from({ length: 7 }, (_, p) => (
          <g key={p}>
            <rect className={ONES.includes(p) ? 'one slide' : 'cell'} x={30 + p * 56} y="36" width="46" height="36" rx="6" />
            <text className="txt" x={53 + p * 56} y="54">{ONES.includes(p) ? '1' : '0'}</text>
            <text className="lbl" x={53 + p * 56} y="88">{p}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="112">Each one keeps its order; the table tracks where it can land</text>
        <text className="lbl" x="220" y="134">Best score per reachable target gives the minimum total</text>
      </svg>
      <div className="cap">Each one can only shift left, and the table records the best cost for every reachable position.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
