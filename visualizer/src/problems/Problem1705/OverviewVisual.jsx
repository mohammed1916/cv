const css = `
.ov1705-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1705-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1705-st { opacity: 0; animation: ov1705-fade 12s linear infinite; }
.ov1705-st1 { animation-delay: 3s; }
.ov1705-st2 { animation-delay: 6s; }
.ov1705-st3 { animation-delay: 9s; }
@keyframes ov1705-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1705-batch { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1705-now { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 2; }
.ov1705-gone { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1705-apple { fill: var(--primary); }
.ov1705-tick { stroke: var(--border); stroke-width: 1.2; }
.ov1705-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1705-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1705-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1705-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1705-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1705-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1705-st { animation: none; opacity: 0; }
  .ov1705-st3 { opacity: 1; }
}
`

// apples = [1, 2], days = [2, 2]. Batch A: 1 apple, rots after day 2. Batch B: 2 apples, rots after day 3.
// Each day eat one apple from the batch that rots soonest, skipping batches that are rotten or empty.
const DAY_X = d => 40 + d * 70
const Days = () => [0, 1, 2, 3].map(d => (
  <g key={d}>
    <line className="ov1705-tick" x1={DAY_X(d)} y1={96} x2={DAY_X(d)} y2={104} />
    <text className="ov1705-lb" x={DAY_X(d)} y={118}>{`day ${d}`}</text>
  </g>
))
const Batch = ({ y, label, cls = 'ov1705-batch', apples = 0 }) => (
  <g>
    <rect className={cls} x={14} y={y} width={292} height={26} rx={6} />
    <text className="ov1705-tx" x={70} y={y + 13}>{label}</text>
    {Array.from({ length: apples }, (_, i) => (
      <circle key={i} className="ov1705-apple" cx={200 + i * 22} cy={y + 13} r={7} />
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1705-root" role="img" aria-label="Each day eat one apple from the batch that rots soonest among batches still fresh and not empty. Count the apples eaten.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <line className="ov1705-tick" x1={20} y1={104} x2={300} y2={104} />
        <Days />
        <g className="ov1705-st ov1705-st0">
          <Batch y={14} label="A: 1 apple, rots after day 2" apples={1} />
          <Batch y={46} label="B: 2 apples, rots after day 3" apples={2} />
          <text className="ov1705-cap" x={160} y={154}>Two batches on the heap, sorted by rot date.</text>
        </g>
        <g className="ov1705-st ov1705-st1">
          <Batch y={14} label="A: eaten today" cls="ov1705-gone" apples={0} />
          <Batch y={46} label="B: 2 apples, rots after day 3" apples={2} />
          <text className="ov1705-cap" x={160} y={154}>Day 0: A is the soonest to rot, so eat from A. Total 1.</text>
        </g>
        <g className="ov1705-st ov1705-st2">
          <Batch y={46} label="B: now 1 apple left" cls="ov1705-now" apples={1} />
          <text className="ov1705-cap" x={160} y={154}>Day 1: A is empty, so drop it. Eat from B. Total 2.</text>
        </g>
        <g className="ov1705-st ov1705-st3">
          <Batch y={46} label="B: empty" cls="ov1705-gone" apples={0} />
          <text className="ov1705-big" x={160} y={92}>3 apples eaten</text>
          <text className="ov1705-cap" x={160} y={154}>Day 2: B still fresh, eat the last one. Goal reached: 3.</text>
        </g>
      </svg>
      <p className="ov1705-goal"><b>Goal:</b> maximise apples eaten, at most one per day, never eating a rotten apple.</p>
    </div>
  )
}
