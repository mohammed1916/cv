const css = `
.ov1730-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1730-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1730-st { opacity: 0; animation: ov1730-fade 12s linear infinite; }
.ov1730-st1 { animation-delay: 3s; }
.ov1730-st2 { animation-delay: 6s; }
.ov1730-st3 { animation-delay: 9s; }
@keyframes ov1730-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1730-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1730-wall { fill: var(--border); }
.ov1730-r1 { fill: var(--primary); fill-opacity: .18; stroke: var(--primary); stroke-width: 1.2; }
.ov1730-r2 { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.2; }
.ov1730-r3 { fill: var(--primary); fill-opacity: .5; stroke: var(--primary); stroke-width: 1.4; }
.ov1730-food { fill: var(--primary); fill-opacity: .75; stroke: var(--primary); stroke-width: 2; }
.ov1730-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1730-dist { fill: var(--text-dim); font: 600 10px system-ui, sans-serif; text-anchor: end; }
.ov1730-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1730-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1730-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1730-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1730-st { animation: none; opacity: 0; }
  .ov1730-st3 { opacity: 1; }
}
`

// Grid: M = start, X = wall, # = food. Breadth-first search expands in rings of equal distance.
const G = [['M', '.', '.'], ['.', 'X', '.'], ['.', '.', '#']]
const dist = { '0,0': 0, '0,1': 1, '1,0': 1, '0,2': 2, '2,0': 2, '1,2': 3, '2,1': 3, '2,2': 4 }
const Grid = ({ ring = -1, reached = false }) => G.map((row, r) => row.map((ch, c) => {
  const d = dist[`${r},${c}`]
  const cls = ch === 'X' ? 'ov1730-wall' : ch === '#' ? (reached ? 'ov1730-food' : 'ov1730-cell') : d !== undefined && d > 0 && d <= ring ? ['ov1730-r1', 'ov1730-r2', 'ov1730-r3'][Math.min(d, 3) - 1] : 'ov1730-cell'
  return (
    <g key={`${r}-${c}`}>
      <rect className={cls} x={60 + c * 60} y={16 + r * 50} width={54} height={44} rx={6} />
      <text className="ov1730-tx" x={87 + c * 60} y={38 + r * 50}>{ch === '.' ? '' : ch}</text>
      {ch === '.' && d !== undefined && d <= ring && <text className="ov1730-dist" x={108 + c * 60} y={24 + r * 50}>{d}</text>}
    </g>
  )
}))

export default function OverviewVisual() {
  return (
    <div className="ov1730-root" role="img" aria-label="Breadth-first search from the start in rings; the first food cell reached is the nearest, and its ring number is the answer.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1730-st ov1730-st0">
          <Grid />
          <text className="ov1730-cap" x={160} y={160}>M is the start, X a wall, # the food. Walk in rings.</text>
        </g>
        <g className="ov1730-st ov1730-st1">
          <Grid ring={1} />
          <text className="ov1730-cap" x={160} y={160}>Ring 1: the two cells next to M.</text>
        </g>
        <g className="ov1730-st ov1730-st2">
          <Grid ring={3} />
          <text className="ov1730-cap" x={160} y={160}>Rings 2 and 3 fill the grid around the wall.</text>
        </g>
        <g className="ov1730-st ov1730-st3">
          <Grid ring={4} reached />
          <text className="ov1730-big" x={160} y={160}>Answer 4</text>
        </g>
      </svg>
      <p className="ov1730-goal"><b>Goal:</b> the fewest steps from the start to any food cell, moving up, down, left or right.</p>
    </div>
  )
}
