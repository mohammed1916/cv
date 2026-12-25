const css = `
.ov1685-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1685-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1685-st { opacity: 0; animation: ov1685-fade 12s linear infinite; }
.ov1685-st1 { animation-delay: 3s; }
.ov1685-st2 { animation-delay: 6s; }
.ov1685-st3 { animation-delay: 9s; }
@keyframes ov1685-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1685-axis { stroke: var(--border); stroke-width: 1.5; }
.ov1685-dot { fill: var(--surface2); stroke: var(--border); stroke-width: 1.4; }
.ov1685-cur { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 2; }
.ov1685-left { fill: var(--primary); fill-opacity: .12; }
.ov1685-right { fill: none; stroke: var(--primary); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1685-gap { stroke: var(--text-dim); stroke-width: 1.4; }
.ov1685-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1685-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1685-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1685-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1685-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1685-st { animation: none; opacity: 0; }
  .ov1685-st3 { opacity: 1; }
}
`

// nums = [1, 4, 6] (sorted). Each index gets its sum of |value - other| over all other values.
const nums = [1, 4, 6]
const X = v => 40 + v * 20
const Line = ({ cur = -1, leftOf = -1 }) => (
  <g>
    <line className="ov1685-axis" x1={24} y1={80} x2={296} y2={80} />
    {nums.map((v, i) => (
      <g key={i}>
        <circle className={i === cur ? 'ov1685-cur' : 'ov1685-dot'} cx={X(v)} cy={80} r={10} />
        <text className="ov1685-tx" x={X(v)} y={80}>{v}</text>
        <text className="ov1685-lb" x={X(v)} y={104}>{`i${i}`}</text>
      </g>
    ))}
    {leftOf >= 0 && <rect className="ov1685-left" x={24} y={60} width={X(nums[leftOf]) - 24 + 14} height={40} rx={8} />}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1685-root" role="img" aria-label="For each value in a sorted list, add the gaps to the values below and above it, using running sums.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1685-st ov1685-st0">
          <Line />
          <text className="ov1685-cap" x={160} y={134}>Values 1, 4, 6. Total = 11. Before the first index, nothing.</text>
          <text className="ov1685-cap" x={160} y={152}>Each index: gap to the values below, plus gap to the values above.</text>
        </g>
        <g className="ov1685-st ov1685-st1">
          <Line cur={0} />
          <text className="ov1685-cap" x={160} y={134}>i0 = 1: above it are 4 and 6. |1-4| + |1-6| = 3 + 5 = 8.</text>
          <text className="ov1685-cap" x={160} y={152}>Answer[0] = 8. Using total 11 - 1 = 10, 10 - 2 x 1 = 8.</text>
        </g>
        <g className="ov1685-st ov1685-st2">
          <Line cur={1} leftOf={1} />
          <text className="ov1685-cap" x={160} y={134}>i1 = 4: below it is 1 (sum 1), above it is 6 (sum 6).</text>
          <text className="ov1685-cap" x={160} y={152}>Left gap 4 x 1 - 1 = 3, right gap 6 - 4 = 2. Answer[1] = 5.</text>
        </g>
        <g className="ov1685-st ov1685-st3">
          <Line cur={2} leftOf={2} />
          <text className="ov1685-cap" x={160} y={134}>i2 = 6: left gap 6 x 2 - 5 = 7. Answer[2] = 7.</text>
          <text className="ov1685-cap" x={160} y={152}>Goal: answers [8, 5, 7] from running prefix sums.</text>
        </g>
      </svg>
      <p className="ov1685-goal"><b>Goal:</b> for every index, the total of absolute differences to all other values, in O(n).</p>
    </div>
  )
}
