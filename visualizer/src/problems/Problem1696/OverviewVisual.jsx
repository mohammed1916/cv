const css = `
.ov1696-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1696-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1696-st { opacity: 0; animation: ov1696-fade 12s linear infinite; }
.ov1696-st1 { animation-delay: 3s; }
.ov1696-st2 { animation-delay: 6s; }
.ov1696-st3 { animation-delay: 9s; }
@keyframes ov1696-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1696-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1696-win { fill: var(--primary); fill-opacity: .2; stroke: var(--primary); stroke-dasharray: 4 3; stroke-width: 1.4; }
.ov1696-now { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 2; }
.ov1696-link { fill: none; stroke: var(--primary); stroke-width: 1.8; }
.ov1696-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1696-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1696-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1696-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1696-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1696-st { animation: none; opacity: 0; }
  .ov1696-st3 { opacity: 1; }
}
`

// nums = [2, 3, -1, 4], k = 2. dp[i] = nums[i] + the best dp among the last k indices.
const nums = [2, 3, -1, 4]
const dp = [2, 5, 4, 9]
const X = i => 46 + i * 72
const Cells = ({ now = -1, win = [] }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={i === now ? 'ov1696-now' : win.includes(i) ? 'ov1696-win' : 'ov1696-c'} x={X(i) - 26} y={34} width={52} height={36} rx={7} />
    <text className="ov1696-tx" x={X(i)} y={52}>{v}</text>
    <text className="ov1696-lb" x={X(i)} y={84}>{`dp ${i <= now ? dp[i] : '?'}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1696-root" role="img" aria-label="Each position takes its own value plus the best score in the last k positions it can jump from.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1696-st ov1696-st0">
          <Cells now={0} />
          <text className="ov1696-cap" x={160} y={116}>Start at index 0 with score 2.</text>
          <text className="ov1696-cap" x={160} y={134}>From each index you may jump forward up to k = 2 steps.</text>
        </g>
        <g className="ov1696-st ov1696-st1">
          <Cells now={1} win={[0]} />
          <path className="ov1696-link" d="M46 34 Q 96 10 118 34" />
          <text className="ov1696-cap" x={160} y={116}>Index 1 can jump from index 0: 3 + 2 = 5.</text>
          <text className="ov1696-cap" x={160} y={134}>Best dp in the window is 2, so dp[1] = 5.</text>
        </g>
        <g className="ov1696-st ov1696-st2">
          <Cells now={2} win={[0, 1]} />
          <text className="ov1696-cap" x={160} y={116}>Index 2 looks at indices 0 and 1, best 5.</text>
          <text className="ov1696-cap" x={160} y={134}>dp[2] = -1 + 5 = 4.</text>
        </g>
        <g className="ov1696-st ov1696-st3">
          <Cells now={3} win={[1, 2]} />
          <path className="ov1696-link" d="M118 34 Q 190 0 262 34" />
          <text className="ov1696-cap" x={160} y={116}>Index 3 looks at indices 1 and 2: best is 5.</text>
          <text className="ov1696-cap" x={160} y={134}>dp[3] = 4 + 5 = 9, the answer at the last index.</text>
        </g>
      </svg>
      <p className="ov1696-goal"><b>Goal:</b> the maximum score of a jump path from index 0 to the last index.</p>
    </div>
  )
}
