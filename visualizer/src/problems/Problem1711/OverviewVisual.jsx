const css = `
.ov1711-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1711-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1711-st { opacity: 0; animation: ov1711-fade 12s linear infinite; }
.ov1711-st1 { animation-delay: 3s; }
.ov1711-st2 { animation-delay: 6s; }
.ov1711-st3 { animation-delay: 9s; }
@keyframes ov1711-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1711-v { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1711-seen { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.2; }
.ov1711-now { fill: var(--primary); fill-opacity: .5; stroke: var(--primary); stroke-width: 2; }
.ov1711-arc { fill: none; stroke: var(--primary); stroke-width: 2; }
.ov1711-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1711-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1711-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1711-big { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1711-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1711-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1711-st { animation: none; opacity: 0; }
  .ov1711-st3 { opacity: 1; }
}
`

// deliciousness = [1, 3, 5, 7, 9]. A pair is good when its sum is a power of two: 4, 8 or 16.
const vals = [1, 3, 5, 7, 9]
const Vals = ({ cls = () => 'ov1711-v' }) => vals.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={18 + i * 58} y={36} width={46} height={34} rx={7} />
    <text className="ov1711-tx" x={41 + i * 58} y={53}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1711-root" role="img" aria-label="Walk the meals in order, looking up earlier values that complete a power-of-two sum with the current value.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1711-st ov1711-st0">
          <Vals />
          <text className="ov1711-cap" x={160} y={104}>Count pairs whose sum is a power of two (2, 4, 8, 16...).</text>
          <text className="ov1711-cap" x={160} y={122}>Each value looks up earlier values that complete a power.</text>
        </g>
        <g className="ov1711-st ov1711-st1">
          <Vals cls={i => (i < 2 ? 'ov1711-seen' : 'ov1711-v')} />
          <path className="ov1711-arc" d="M41 36 Q 70 2 99 36" />
          <text className="ov1711-cap" x={160} y={104}>1 + 3 = 4, a power of two. Pairs: 1.</text>
          <text className="ov1711-cap" x={160} y={122}>Each power 2, 4, 8, ... is tried for each value.</text>
        </g>
        <g className="ov1711-st ov1711-st2">
          <Vals cls={i => (i === 2 ? 'ov1711-now' : i < 2 ? 'ov1711-seen' : 'ov1711-v')} />
          <path className="ov1711-arc" d="M99 36 Q 130 4 157 36" />
          <text className="ov1711-cap" x={160} y={104}>5 with 3 gives 8, a power of two. Pairs: 2.</text>
          <text className="ov1711-cap" x={160} y={122}>5 with 1 gives 6, not a power.</text>
        </g>
        <g className="ov1711-st ov1711-st3">
          <Vals cls={() => 'ov1711-seen'} />
          <text className="ov1711-cap" x={160} y={104}>7 with 1 gives 8, and 9 with 7 gives 16. Both count.</text>
          <text className="ov1711-big" x={160} y={142}>Total pairs: 4</text>
        </g>
      </svg>
      <p className="ov1711-goal"><b>Goal:</b> count index pairs i &lt; j whose deliciousness sums to a power of two.</p>
    </div>
  )
}
