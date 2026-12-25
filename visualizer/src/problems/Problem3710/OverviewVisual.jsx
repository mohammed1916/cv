// Overview visual for Problem 3710: split points into two non-empty groups to maximise the smallest Manhattan distance inside either group.
const GOAL = 'Split the points into two groups to maximise the closest Manhattan pair within a group'

const PTS = [[1, 1], [2, 8], [7, 2], [8, 7]]

export default function OverviewVisual() {
  return (
    <div className="ov3710" role="img" aria-label={GOAL}>
      <style>{`
.ov3710{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3710 svg{width:100%;max-width:420px;height:auto;justify-self:center}
.ov3710 .grid{stroke:var(--border);stroke-width:1}
.ov3710 .pt{fill:var(--surface);stroke:var(--text-dim)}
.ov3710 .gA{fill:color-mix(in srgb,var(--primary) 40%,transparent);stroke:var(--primary)}
.ov3710 .gB{fill:var(--surface2);stroke:var(--primary);stroke-dasharray:3 2}
.ov3710 .link{stroke:var(--primary);stroke-width:1.5;opacity:0;animation:ov3710-link 8s steps(1,end) infinite}
@keyframes ov3710-link{0%,40%{opacity:0}45%,100%{opacity:1}}
.ov3710 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3710 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3710 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3710 *{animation:none!important}.ov3710 .link{opacity:1}}
`}</style>
      <svg viewBox="0 0 420 180" aria-hidden="true">
        <rect className="grid" x="20" y="20" width="380" height="130" fill="none" />
        <text className="lbl" x="210" y="14">Two groups; within a group, the closest pair decides the score</text>
        {PTS.map(([x, y], i) => (
          <circle key={i} className={i < 2 ? 'gA' : 'gB'} cx={40 + x * 40} cy={150 - y * 14} r="7" />
        ))}
        <line className="link" x1={40 + 1 * 40} y1={150 - 1 * 14} x2={40 + 2 * 40} y2={150 - 8 * 14} />
        <text className="lbl" x="210" y="172">Dashed group and solid group are chosen so both stay far apart</text>
      </svg>
      <div className="cap">The chosen split keeps nearby points together only when no other split does better.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
