const css = `
.ov1726-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1726-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1726-st { opacity: 0; animation: ov1726-fade 12s linear infinite; }
.ov1726-st1 { animation-delay: 3s; }
.ov1726-st2 { animation-delay: 6s; }
.ov1726-st3 { animation-delay: 9s; }
@keyframes ov1726-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1726-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1726-hit { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.8; }
.ov1726-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1726-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1726-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1726-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1726-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1726-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1726-st { animation: none; opacity: 0; }
  .ov1726-st3 { opacity: 1; }
}
`

// nums = [2, 3, 6, 4]. Look at every pair i < j and count pairs by product.
// Products: 6, 12, 8, 18, 12, 24. The product 12 appears twice.
const pairs = [['2', '3', 6], ['2', '6', 12], ['2', '4', 8], ['3', '6', 18], ['3', '4', 12], ['6', '4', 24]]
const Grid = ({ hot = () => false, shown = 6 }) => pairs.slice(0, shown).map(([a, b, p], i) => (
  <g key={i}>
    <rect className={hot(p) ? 'ov1726-hit' : 'ov1726-c'} x={10 + (i % 3) * 104} y={24 + Math.floor(i / 3) * 40} width={96} height={32} rx={6} />
    <text className="ov1726-tx" x={58 + (i % 3) * 104} y={40 + Math.floor(i / 3) * 40}>{`${a},${b} = ${p}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1726-root" role="img" aria-label="Count pairs of positions by their product; any two pairs with the same product combine into 8 ordered tuples.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1726-st ov1726-st0">
          <Grid shown={0} />
          <text className="ov1726-cap" x={160} y={92}>nums = 2, 3, 6, 4. Take every pair of positions.</text>
          <text className="ov1726-cap" x={160} y={112}>Group the pairs by their product.</text>
        </g>
        <g className="ov1726-st ov1726-st1">
          <Grid />
          <text className="ov1726-cap" x={160} y={122}>Six pairs, products 6, 12, 8, 18, 12, 24.</text>
        </g>
        <g className="ov1726-st ov1726-st2">
          <Grid hot={p => p === 12} />
          <text className="ov1726-cap" x={160} y={122}>Product 12 occurs twice: 2 x 6 and 3 x 4.</text>
        </g>
        <g className="ov1726-st ov1726-st3">
          <text className="ov1726-big" x={160} y={70}>8 x (2 x 1 / 2) = 8</text>
          <text className="ov1726-cap" x={160} y={104}>Two equal pairs give 8 ordered tuples. Goal: total, here 8.</text>
        </g>
      </svg>
      <p className="ov1726-goal"><b>Goal:</b> count ordered tuples of distinct values whose first two products equal the last two products.</p>
    </div>
  )
}
