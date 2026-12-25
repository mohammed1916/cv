const css = `
.ov1681-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1681-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1681-st { opacity: 0; animation: ov1681-fade 12s linear infinite; }
.ov1681-st1 { animation-delay: 3s; }
.ov1681-st2 { animation-delay: 6s; }
.ov1681-st3 { animation-delay: 9s; }
@keyframes ov1681-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1681-ball { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1681-ga { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.6; }
.ov1681-gb { fill: none; stroke: var(--primary); stroke-width: 1.6; stroke-dasharray: 5 3; }
.ov1681-tx { fill: var(--text); font: 600 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1681-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; }
.ov1681-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1681-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1681-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1681-st { animation: none; opacity: 0; }
  .ov1681-st3 { opacity: 1; }
}
`

// nums = [1, 2, 1, 4], k = 2. Two groups of two, values distinct inside each group.
const nums = [1, 2, 1, 4]
const Balls = ({ cls = () => 'ov1681-ball' }) => nums.map((v, i) => (
  <g key={i}>
    <circle className={cls(i)} cx={48 + i * 76} cy={50} r={20} />
    <text className="ov1681-tx" x={48 + i * 76} y={50}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1681-root" role="img" aria-label="Split the numbers into groups of equal size with distinct values; a group costs its largest minus smallest value.">
      <style>{css}</style>
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <g className="ov1681-st ov1681-st0">
          <Balls />
          <text className="ov1681-cap" x={160} y={110}>Make 2 groups of 2. Values inside one group must differ.</text>
          <text className="ov1681-cap" x={160} y={128}>A group costs its largest value minus its smallest.</text>
          <text className="ov1681-lb" x={160} y={160}>Each subset is scored once and reused via bitmasks.</text>
        </g>
        <g className="ov1681-st ov1681-st1">
          <Balls cls={i => (i === 0 || i === 1 ? 'ov1681-ga' : 'ov1681-ball')} />
          <text className="ov1681-lb" x={100} y={100}>group A</text>
          <text className="ov1681-cap" x={160} y={124}>Group A holds 1 and 2: cost 2 - 1 = 1.</text>
          <text className="ov1681-cap" x={160} y={142}>The lowest unused value anchors this group.</text>
        </g>
        <g className="ov1681-st ov1681-st2">
          <Balls cls={i => (i === 2 || i === 3 ? 'ov1681-gb' : 'ov1681-ball')} />
          <text className="ov1681-lb" x={220} y={100}>group B</text>
          <text className="ov1681-cap" x={160} y={124}>Group B holds 1 and 4: cost 4 - 1 = 3.</text>
          <text className="ov1681-cap" x={160} y={142}>Both 1s had to split, since equal values are not allowed together.</text>
        </g>
        <g className="ov1681-st ov1681-st3">
          <Balls cls={i => (i < 2 ? 'ov1681-ga' : 'ov1681-gb')} />
          <text className="ov1681-cap" x={160} y={124}>Total cost 1 + 3 = 4 is the smallest split.</text>
          <text className="ov1681-cap" x={160} y={142}>Goal: the minimum total incompatibility, here 4.</text>
        </g>
      </svg>
      <p className="ov1681-goal"><b>Goal:</b> split the numbers into k equal groups with distinct values that minimise the summed spread.</p>
    </div>
  )
}
