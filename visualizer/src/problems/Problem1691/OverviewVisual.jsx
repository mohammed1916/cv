const css = `
.ov1691-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1691-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1691-st { opacity: 0; animation: ov1691-fade 12s linear infinite; }
.ov1691-st1 { animation-delay: 3s; }
.ov1691-st2 { animation-delay: 6s; }
.ov1691-st3 { animation-delay: 9s; }
@keyframes ov1691-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1691-box { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1691-sorted { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1691-stack { fill: var(--primary); fill-opacity: .45; stroke: var(--primary); stroke-width: 1.4; }
.ov1691-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1691-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1691-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1691-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1691-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1691-st { animation: none; opacity: 0; }
  .ov1691-st3 { opacity: 1; }
}
`

// Three boxes: [2,1,3], [1,1,1], [3,2,2]. Sorting each box's sides lets us compare them in any rotation.
const Raw = ({ cls = () => 'ov1691-box' }) => [['2 x 1 x 3', 0], ['1 x 1 x 1', 1], ['3 x 2 x 2', 2]].map(([t, i]) => (
  <g key={i}>
    <rect className={cls(i)} x={20 + i * 102} y={40} width={92} height={40} rx={8} />
    <text className="ov1691-tx" x={66 + i * 102} y={60}>{t}</text>
  </g>
))
// Sorted sides: [1,2,3], [1,1,1], [2,2,3]. Ordered: [1,1,1], [1,2,3], [2,2,3]. Heights are the largest sides.
const Chain = ({ heights, cls = () => 'ov1691-stack' }) => heights.map((h, i) => (
  <g key={i}>
    <rect className={cls(i)} x={40 + i * 92} y={140 - h * 8} width={70} height={h * 8} rx={4} />
    <text className="ov1691-tx" x={75 + i * 92} y={140 - h * 8 - 8}>{`best ${[1, 4, 7][i]}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1691-root" role="img" aria-label="Sort each box's sides, order the boxes, then stack each box on the tallest stack that a smaller box can carry.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1691-st ov1691-st0">
          <Raw />
          <text className="ov1691-cap" x={160} y={110}>Each box can be turned, so only its sorted sides matter.</text>
          <text className="ov1691-cap" x={160} y={128}>A box sits on another only if every side fits.</text>
        </g>
        <g className="ov1691-st ov1691-st1">
          <Raw cls={() => 'ov1691-sorted'} />
          <text className="ov1691-cap" x={160} y={110}>Sorted sides: 1x2x3, 1x1x1, 2x2x3.</text>
          <text className="ov1691-cap" x={160} y={128}>Order them small to large: 1x1x1, 1x2x3, 2x2x3.</text>
        </g>
        <g className="ov1691-st ov1691-st2">
          <Chain heights={[1, 3, 3]} />
          <text className="ov1691-cap" x={160} y={170}>1x1x1 stands alone. 1x2x3 sits on it: 1 + 3 = 4.</text>
        </g>
        <g className="ov1691-st ov1691-st3">
          <Chain heights={[1, 3, 3]} cls={i => (i === 2 ? 'ov1691-stack' : 'ov1691-sorted')} />
          <text className="ov1691-cap" x={160} y={170}>2x2x3 sits on 1x2x3: 4 + 3 = 7. Goal: tallest stack = 7.</text>
        </g>
      </svg>
      <p className="ov1691-goal"><b>Goal:</b> build the tallest stack of boxes where each box fits, in every rotation, inside the one below.</p>
    </div>
  )
}
