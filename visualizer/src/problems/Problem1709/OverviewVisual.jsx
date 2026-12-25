const css = `
.ov1709-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1709-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1709-st { opacity: 0; animation: ov1709-fade 12s linear infinite; }
.ov1709-st1 { animation-delay: 3s; }
.ov1709-st2 { animation-delay: 6s; }
.ov1709-st3 { animation-delay: 9s; }
@keyframes ov1709-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1709-axis { stroke: var(--border); stroke-width: 2; }
.ov1709-visit { fill: var(--surface2); stroke: var(--text-dim); stroke-width: 1.4; }
.ov1709-end { fill: none; stroke: var(--text-dim); stroke-dasharray: 3 3; stroke-width: 1.4; }
.ov1709-win { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.4; }
.ov1709-best { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 2; }
.ov1709-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1709-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1709-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1709-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1709-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1709-st { animation: none; opacity: 0; }
  .ov1709-st3 { opacity: 1; }
}
`

// One user's visits on day 0, 3 and 10. The last window runs to the fixed end date, day 20.
const X = d => 24 + d * 13
const Line = ({ wins = [], best = null }) => (
  <g>
    <line className="ov1709-axis" x1={X(0)} y1={80} x2={X(20)} y2={80} />
    {wins.map(([a, b], k) => (
      <rect key={k} className={best === k ? 'ov1709-best' : 'ov1709-win'} x={X(a)} y={70} width={X(b) - X(a)} height={20} rx={4} />
    ))}
    {[0, 3, 10].map(d => (
      <g key={d}>
        <circle className="ov1709-visit" cx={X(d)} cy={80} r={6} />
        <text className="ov1709-lb" x={X(d)} y={100}>{`d${d}`}</text>
      </g>
    ))}
    <line className="ov1709-end" x1={X(20)} y1={62} x2={X(20)} y2={98} />
    <text className="ov1709-lb" x={X(20)} y={100}>end</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1709-root" role="img" aria-label="For one user, measure the gap in days between consecutive visits, with the last gap running to a fixed end date. Keep the largest gap.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1709-st ov1709-st0">
          <Line />
          <text className="ov1709-cap" x={160} y={122}>Visits on days 0, 3 and 10. End date is day 20.</text>
        </g>
        <g className="ov1709-st ov1709-st1">
          <Line wins={[[0, 3]]} best={0} />
          <text className="ov1709-cap" x={160} y={122}>Gap 0 to 3 is 3 days. Biggest so far: 3.</text>
        </g>
        <g className="ov1709-st ov1709-st2">
          <Line wins={[[0, 3], [3, 10]]} best={1} />
          <text className="ov1709-cap" x={160} y={122}>Gap 3 to 10 is 7 days. Biggest is now 7.</text>
        </g>
        <g className="ov1709-st ov1709-st3">
          <Line wins={[[0, 3], [3, 10], [10, 20]]} best={2} />
          <text className="ov1709-cap" x={160} y={122}>Last gap 10 to end is 10 days. Goal: biggest window = 10.</text>
        </g>
      </svg>
      <p className="ov1709-goal"><b>Goal:</b> for each user, the largest number of days between consecutive visits, counting to the end date for the last one.</p>
    </div>
  )
}
