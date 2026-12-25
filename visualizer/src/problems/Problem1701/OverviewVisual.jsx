const css = `
.ov1701-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1701-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1701-st { opacity: 0; animation: ov1701-fade 12s linear infinite; }
.ov1701-st1 { animation-delay: 3s; }
.ov1701-st2 { animation-delay: 6s; }
.ov1701-st3 { animation-delay: 9s; }
@keyframes ov1701-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1701-axis { stroke: var(--border); stroke-width: 1.2; }
.ov1701-arr { fill: none; stroke: var(--text-dim); stroke-width: 1.2; stroke-dasharray: 3 3; }
.ov1701-job { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.5; }
.ov1701-wait { fill: var(--text-dim); fill-opacity: .25; }
.ov1701-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1701-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1701-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1701-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1701-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1701-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1701-st { animation: none; opacity: 0; }
  .ov1701-st3 { opacity: 1; }
}
`

// Customers as [arrival, cook time]: [1, 2], [2, 5], [4, 3]. One cook serves them in arrival order.
const X = t => 24 + t * 24
const Axis = () => (
  <g>
    <line className="ov1701-axis" x1={20} y1={120} x2={300} y2={120} />
    {[0, 2, 4, 6, 8, 10].map(t => (
      <text key={t} className="ov1701-lb" x={X(t)} y={134}>{t}</text>
    ))}
  </g>
)
const Job = ({ s, f, a, label }) => (
  <g>
    <rect className="ov1701-wait" x={X(a)} y={70} width={X(s) - X(a)} height={22} rx={4} />
    <rect className="ov1701-job" x={X(s)} y={70} width={X(f) - X(s)} height={22} rx={4} />
    <text className="ov1701-tx" x={(X(s) + X(f)) / 2} y={81}>{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1701-root" role="img" aria-label="Serve orders in arrival order; each order starts when the cook is free or the customer arrives, and the wait is finish minus arrival.">
      <style>{css}</style>
      <svg viewBox="0 0 320 160" aria-hidden="true">
        <Axis />
        <g className="ov1701-st ov1701-st0">
          <text className="ov1701-cap" x={160} y={40}>Arrivals at 1, 2, 4 with cook times 2, 5, 3.</text>
          <text className="ov1701-cap" x={160} y={58}>Cook serves in arrival order, one at a time.</text>
        </g>
        <g className="ov1701-st ov1701-st1">
          <Job a={1} s={1} f={3} label="c1" />
          <text className="ov1701-cap" x={160} y={40}>c1 arrives at 1, cook starts at 1, done at 3. Wait 2.</text>
        </g>
        <g className="ov1701-st ov1701-st2">
          <Job a={1} s={1} f={3} label="c1" />
          <Job a={2} s={3} f={8} label="c2" />
          <text className="ov1701-cap" x={160} y={40}>c2 arrives at 2 but waits until 3, done at 8. Wait 6.</text>
        </g>
        <g className="ov1701-st ov1701-st3">
          <Job a={1} s={1} f={3} label="c1" />
          <Job a={2} s={3} f={8} label="c2" />
          <Job a={4} s={8} f={11} label="c3" />
          <text className="ov1701-big" x={160} y={40}>(2 + 6 + 7) / 3 = 5</text>
          <text className="ov1701-cap" x={160} y={58}>Goal: average of finish minus arrival, per customer.</text>
        </g>
      </svg>
      <p className="ov1701-goal"><b>Goal:</b> the average time from each customer's arrival to their finished order.</p>
    </div>
  )
}
