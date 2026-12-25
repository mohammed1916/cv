const css = `
.ov1706-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1706-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1706-st { opacity: 0; animation: ov1706-fade 12s linear infinite; }
.ov1706-st1 { animation-delay: 3s; }
.ov1706-st2 { animation-delay: 6s; }
.ov1706-st3 { animation-delay: 9s; }
@keyframes ov1706-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1706-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1706-path { fill: var(--primary); fill-opacity: .2; stroke: var(--primary); stroke-width: 1.2; }
.ov1706-ball { fill: var(--primary); }
.ov1706-exit { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.8; }
.ov1706-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1706-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1706-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1706-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1706-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1706-st { animation: none; opacity: 0; }
  .ov1706-st3 { opacity: 1; }
}
`

// Grid of deflectors: 1 sends the ball right, -1 sends it left. Ball starts at the top of column 0.
// Rows: [1, 1, 1, -1], [-1, -1, -1, -1], [1, 1, 1, 1]. A ball is trapped if it bounces into a neighbour that sends it back.
const grid = [[1, 1, 1, -1], [-1, -1, -1, -1], [1, 1, 1, 1]]
const CX = c => 40 + c * 58
const CY = r => 36 + r * 40
const Grid = ({ ball = null, exit = null }) => (
  <g>
    {grid.map((row, r) => row.map((d, c) => (
      <g key={`${r}-${c}`}>
        <rect className="ov1706-cell" x={CX(c) - 22} y={CY(r) - 16} width={44} height={32} rx={6} />
        <text className="ov1706-tx" x={CX(c)} y={CY(r)}>{d === 1 ? '\u2192' : '\u2190'}</text>
      </g>
    )))}
    {ball && <circle className="ov1706-ball" cx={CX(ball[1])} cy={CY(ball[0])} r={7} />}
    {exit !== null && <rect className="ov1706-exit" x={CX(exit) - 22} y={CY(2) + 22} width={44} height={10} rx={4} />}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1706-root" role="img" aria-label="Drop a ball into each top column; it follows the arrows row by row and exits at the bottom, or is trapped by a V shape.">
      <style>{css}</style>
      <svg viewBox="0 0 260 180" aria-hidden="true">
        <g className="ov1706-st ov1706-st0">
          <Grid ball={[0, 0]} />
          <text className="ov1706-cap" x={130} y={164}>Ball drops in column 0. Follow the arrow in each cell.</text>
        </g>
        <g className="ov1706-st ov1706-st1">
          <Grid ball={[0, 1]} />
          <text className="ov1706-cap" x={130} y={164}>Row 0 sends it right: now at column 1.</text>
        </g>
        <g className="ov1706-st ov1706-st2">
          <Grid ball={[1, 0]} />
          <text className="ov1706-cap" x={130} y={164}>Row 1 sends it left: now at column 0.</text>
        </g>
        <g className="ov1706-st ov1706-st3">
          <Grid ball={[2, 1]} exit={1} />
          <text className="ov1706-cap" x={130} y={164}>Row 2 sends it right and it exits at column 1. Answer 1.</text>
        </g>
      </svg>
      <p className="ov1706-goal"><b>Goal:</b> for each top column, the exit column at the bottom, or -1 if the ball gets trapped.</p>
    </div>
  )
}
