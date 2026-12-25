// Overview visual for Problem 3705: keep orders in the time window, count them per customer, then keep customers with enough orders.
const GOAL = 'Keep orders in the time window, count per customer, and keep customers with enough orders'

const ORDERS = [['A', '18:20'], ['B', '19:05'], ['A', '19:40'], ['A', '21:00']]

export default function OverviewVisual() {
  return (
    <div className="ov3705" role="img" aria-label={GOAL}>
      <style>{`
.ov3705{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3705 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3705 .cell{fill:var(--surface);stroke:var(--border)}
.ov3705 .in{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3705 .out{fill:var(--surface);stroke:var(--border);opacity:.4}
.ov3705 .win{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:5 3}
.ov3705 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3705 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3705 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3705 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3705 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Time window is a band; orders outside it are dropped</text>
        <rect className="win" x="120" y="22" width="220" height="30" rx="6" />
        {ORDERS.map(([c, t], i) => {
          const inside = t >= '18:00' && t <= '20:00'
          return (
            <g key={i}>
              <rect className={inside ? 'in' : 'out'} x={40 + i * 100} y="64" width="84" height="34" rx="6" />
              <text className="txt" x={82 + i * 100} y="81">{c} {t}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="124">Customer A has 2 orders in the window; B has 1</text>
        <text className="lbl" x="220" y="144">Keep customers whose in-window count reaches the threshold</text>
      </svg>
      <div className="cap">Filter by time first, then count by customer, then apply the threshold.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
