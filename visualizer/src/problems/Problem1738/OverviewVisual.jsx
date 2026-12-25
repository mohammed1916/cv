const css = `
.ov1738-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1738-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1738-st { opacity: 0; animation: ov1738-fade 12s linear infinite; }
.ov1738-st1 { animation-delay: 3s; }
.ov1738-st2 { animation-delay: 6s; }
.ov1738-st3 { animation-delay: 9s; }
@keyframes ov1738-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1738-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1738-reg { fill: var(--primary); fill-opacity: .2; stroke: var(--primary); stroke-width: 1.4; }
.ov1738-hit { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 2; }
.ov1738-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1738-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1738-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1738-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1738-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1738-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1738-st { animation: none; opacity: 0; }
  .ov1738-st3 { opacity: 1; }
}
`

// matrix = [[5, 2], [1, 6]], k = 2. Each cell's value is the XOR of the rectangle from the top-left corner to it.
// Values: 5, 7 (5^2), 4 (5^1), 0 (5^2^1^6). Sorted high to low: 7, 5, 4, 0. The 2nd largest is 5.
const M = [[5, 2], [1, 6]]
const V = [[5, 7], [4, 0]]
const SORT = [7, 5, 4, 0]
const Cell = ({ r, c, cls, val }) => (
  <g>
    <rect className={cls} x={60 + c * 96} y={22 + r * 46} width={86} height={40} rx={7} />
    <text className="ov1738-tx" x={103 + c * 96} y={42 + r * 46}>{val}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1738-root" role="img" aria-label="Compute the XOR of every rectangle that starts at the top-left corner, collect the values, and pick the k-th largest.">
      <style>{css}</style>
      <svg viewBox="0 0 260 130" aria-hidden="true">
        <g className="ov1738-st ov1738-st0">
          {[0, 1].map(r => [0, 1].map(c => <Cell key={`${r}${c}`} r={r} c={c} cls="ov1738-c" val={M[r][c]} />))}
          <text className="ov1738-cap" x={130} y={122}>Matrix values, shown as they sit in the grid.</text>
        </g>
        <g className="ov1738-st ov1738-st1">
          <Cell r={0} c={0} cls="ov1738-hit" val={V[0][0]} />
          <Cell r={0} c={1} cls="ov1738-reg" val={V[0][1]} />
          <Cell r={1} c={0} cls="ov1738-reg" val={V[1][0]} />
          <Cell r={1} c={1} cls="ov1738-reg" val={V[1][1]} />
          <text className="ov1738-cap" x={130} y={122}>Each cell holds the XOR of its top-left rectangle.</text>
        </g>
        <g className="ov1738-st ov1738-st2">
          <text className="ov1738-tx" x={130} y={34}>{`values: ${SORT.join(', ')}`}</text>
          <text className="ov1738-cap" x={130} y={64}>Sorted high to low: 7, 5, 4, 0.</text>
          <text className="ov1738-cap" x={130} y={84}>Count from the top.</text>
        </g>
        <g className="ov1738-st ov1738-st3">
          <text className="ov1738-big" x={130} y={60}>k = 2 gives 5</text>
          <text className="ov1738-cap" x={130} y={104}>Goal: the k-th largest rectangle XOR value.</text>
        </g>
      </svg>
      <p className="ov1738-goal"><b>Goal:</b> the k-th largest XOR over all rectangles anchored at the top-left corner.</p>
    </div>
  )
}
