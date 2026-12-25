const css = `
.ov1695-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1695-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1695-st { opacity: 0; animation: ov1695-fade 12s linear infinite; }
.ov1695-st1 { animation-delay: 3s; }
.ov1695-st2 { animation-delay: 6s; }
.ov1695-st3 { animation-delay: 9s; }
@keyframes ov1695-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1695-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1695-win { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 2; }
.ov1695-dup { fill: none; stroke: var(--text); stroke-width: 2; stroke-dasharray: 4 3; }
.ov1695-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1695-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1695-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1695-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1695-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1695-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1695-st { animation: none; opacity: 0; }
  .ov1695-st3 { opacity: 1; }
}
`

// nums = [4, 2, 4, 5, 6]. The window holds distinct values; a repeat shrinks it from the left.
const nums = [4, 2, 4, 5, 6]
const Arr = ({ from = 0, to = -1, dup = -1 }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={i === dup ? 'ov1695-dup' : i >= from && i <= to ? 'ov1695-win' : 'ov1695-c'} x={12 + i * 58} y={40} width={50} height={40} rx={7} />
    <text className="ov1695-tx" x={37 + i * 58} y={60}>{v}</text>
    <text className="ov1695-lb" x={37 + i * 58} y={96}>{i}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1695-root" role="img" aria-label="Slide a window over the numbers that keeps every value distinct, and track the largest window sum.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1695-st ov1695-st0">
          <Arr from={0} to={1} />
          <text className="ov1695-cap" x={160} y={124}>Window [4, 2] is distinct. Sum 6. Best = 6.</text>
          <text className="ov1695-cap" x={160} y={142}>Extend right while values stay distinct.</text>
        </g>
        <g className="ov1695-st ov1695-st1">
          <Arr from={1} to={2} dup={2} />
          <text className="ov1695-cap" x={160} y={124}>The next 4 repeats the 4 at index 0, which left the window.</text>
          <text className="ov1695-cap" x={160} y={142}>Shrink from the left until the duplicate is gone. Window [2, 4].</text>
        </g>
        <g className="ov1695-st ov1695-st2">
          <Arr from={1} to={4} />
          <text className="ov1695-cap" x={160} y={124}>Window [2, 4, 5, 6] is all distinct. Sum 17.</text>
          <text className="ov1695-cap" x={160} y={142}>Best = 17, the largest sum seen.</text>
        </g>
        <g className="ov1695-st ov1695-st3">
          <text className="ov1695-big" x={160} y={62}>17</text>
          <text className="ov1695-cap" x={160} y={124}>Goal: the maximum sum of a run with no repeated value.</text>
        </g>
      </svg>
      <p className="ov1695-goal"><b>Goal:</b> the largest subarray sum in which every value appears at most once.</p>
    </div>
  )
}
