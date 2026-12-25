const css = `
.ov1703-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1703-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1703-st { opacity: 0; animation: ov1703-fade 12s linear infinite; }
.ov1703-st1 { animation-delay: 3s; }
.ov1703-st2 { animation-delay: 6s; }
.ov1703-st3 { animation-delay: 9s; }
@keyframes ov1703-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1703-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1703-one { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.4; }
.ov1703-mid { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; }
.ov1703-move { stroke: var(--text-dim); stroke-width: 1.4; fill: none; }
.ov1703-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1703-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1703-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1703-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1703-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1703-st { animation: none; opacity: 0; }
  .ov1703-st3 { opacity: 1; }
}
`

// nums = [1, 0, 0, 1, 0, 1, 1], k = 2. The ones sit at positions 0, 3, 5, 6.
const nums = [1, 0, 0, 1, 0, 1, 1]
const X = i => 22 + i * 42
const Row = ({ win = [], median = -1 }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={v === 1 ? 'ov1703-one' : 'ov1703-cell'} x={X(i) - 16} y={40} width={32} height={32} rx={6} />
    <text className="ov1703-tx" x={X(i)} y={56}>{v}</text>
    <text className="ov1703-lb" x={X(i)} y={88}>{i}</text>
    {win.includes(i) && <rect className="ov1703-mid" x={X(i) - 19} y={36} width={38} height={40} rx={8} />}
    {i === median && <text className="ov1703-lb" x={X(i)} y={104}>median</text>}
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1703-root" role="img" aria-label="Pick k ones that are close together; slide them toward their middle one, and the cost is the total distance moved.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1703-st ov1703-st0">
          <Row />
          <text className="ov1703-cap" x={160} y={136}>Ones at positions 0, 3, 5, 6. Pick k = 2 ones to join.</text>
          <text className="ov1703-cap" x={160} y={154}>Each one slides toward the middle chosen one.</text>
        </g>
        <g className="ov1703-st ov1703-st1">
          <Row win={[0, 3]} median={0} />
          <text className="ov1703-cap" x={160} y={136}>Window (0, 3): moving 3 to 1 costs 2 swaps.</text>
          <text className="ov1703-cap" x={160} y={154}>Cost so far: 2.</text>
        </g>
        <g className="ov1703-st ov1703-st2">
          <Row win={[3, 5]} median={5} />
          <text className="ov1703-cap" x={160} y={136}>Window (3, 5): moving 3 to 4 costs 1 swap.</text>
          <text className="ov1703-cap" x={160} y={154}>Cost 1, which beats 2.</text>
        </g>
        <g className="ov1703-st ov1703-st3">
          <Row win={[5, 6]} median={6} />
          <text className="ov1703-cap" x={160} y={136}>Window (5, 6) is already adjacent: cost 0.</text>
          <text className="ov1703-cap" x={160} y={154}>Goal: the minimum swaps, here 0.</text>
        </g>
      </svg>
      <p className="ov1703-goal"><b>Goal:</b> the fewest adjacent swaps to gather k ones into one consecutive block.</p>
    </div>
  )
}
