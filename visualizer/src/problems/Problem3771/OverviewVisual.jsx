// Overview visual for Problem 3771: starting at each room with full health, walk to the last room, losing each room's damage; the best start is kept.
const GOAL = 'From each starting room with full health, walk to the end and keep the best start'

const ROOMS = [2, 5, 1, 4]

export default function OverviewVisual() {
  return (
    <div className="ov3771" role="img" aria-label={GOAL}>
      <style>{`
.ov3771{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3771 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3771 .cell{fill:var(--surface);stroke:var(--border)}
.ov3771 .walk{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);animation:ov3771-walk 9s steps(1,end) infinite;opacity:.2}
.ov3771 .w1{animation-delay:0s}.ov3771 .w2{animation-delay:2.2s}.ov3771 .w3{animation-delay:4.4s}.ov3771 .w4{animation-delay:6.6s}
@keyframes ov3771-walk{0%,20%{opacity:1}25%,100%{opacity:.2}}
.ov3771 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3771 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3771 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3771 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3771 *{animation:none!important}.ov3771 .walk{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Damage per room; a start at room r walks right, losing each room's damage</text>
        {ROOMS.map((d, i) => (
          <g key={i} className={`walk w${i + 1}`}>
            <rect className="cell" x={40 + i * 96} y="36" width="80" height="36" rx="6" />
            <text className="txt" x={80 + i * 96} y="54">damage {d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="108">Starting at room 1 loses 2 + 5 + 1 + 4 along the way</text>
        <text className="lbl" x="220" y="130">Health must stay positive at every room on the route</text>
      </svg>
      <div className="cap">Each possible start is walked to the end; the start that leaves the most health wins.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
