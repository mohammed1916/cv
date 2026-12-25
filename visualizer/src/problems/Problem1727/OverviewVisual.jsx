const css = `
.ov1727-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1727-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1727-st { opacity: 0; animation: ov1727-fade 12s linear infinite; }
.ov1727-st1 { animation-delay: 3s; }
.ov1727-st2 { animation-delay: 6s; }
.ov1727-st3 { animation-delay: 9s; }
@keyframes ov1727-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1727-on { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1; }
.ov1727-off { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1727-hit { fill: var(--primary); fill-opacity: .65; stroke: var(--primary); stroke-width: 1.8; }
.ov1727-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1727-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1727-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1727-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1727-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1727-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1727-st { animation: none; opacity: 0; }
  .ov1727-st3 { opacity: 1; }
}
`

// matrix = [[1, 0, 1], [1, 1, 0], [1, 1, 1]]. Column heights grow down each column while the cell is 1.
// In row r, sort the heights high to low; sorted[j] * (j + 1) is a rectangle that is j + 1 columns wide.
const M = [[1, 0, 1], [1, 1, 0], [1, 1, 1]]
const Mat = ({ row = -1 }) => M.map((r, i) => r.map((v, j) => (
  <g key={`${i}-${j}`}>
    <rect className={i === row ? 'ov1727-hit' : v ? 'ov1727-on' : 'ov1727-off'} x={60 + j * 34} y={14 + i * 30} width={30} height={26} rx={5} />
    <text className="ov1727-tx" x={75 + j * 34} y={28 + i * 30}>{v}</text>
  </g>
)))
const Heights = ({ h, label, y }) => (
  <g>
    <text className="ov1727-lb" x={6} y={y + 12} style={{ textAnchor: 'start' }}>{label}</text>
    {h.map((v, j) => (
      <text key={j} className="ov1727-tx" x={200 + j * 36} y={y + 12}>{v}</text>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1727-root" role="img" aria-label="Keep a column-height count per row, sort the heights in each row, and take the best rectangle of width j + 1 times its height.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1727-st ov1727-st0">
          <Mat />
          <text className="ov1727-cap" x={160} y={124}>Columns may be reordered, so only height counts matter.</text>
          <text className="ov1727-cap" x={160} y={142}>Heights count consecutive 1s above each cell.</text>
        </g>
        <g className="ov1727-st ov1727-st1">
          <Mat row={0} />
          <Heights h={[1, 0, 1]} label="row 1" y={122} />
          <text className="ov1727-cap" x={160} y={160}>Sorted 1, 1, 0: best = max(1, 2, 0) = 2.</text>
        </g>
        <g className="ov1727-st ov1727-st2">
          <Mat row={2} />
          <Heights h={[3, 2, 1]} label="row 3" y={122} />
          <text className="ov1727-cap" x={160} y={160}>Sorted 3, 2, 1: max(3, 4, 3) = 4 from two columns.</text>
        </g>
        <g className="ov1727-st ov1727-st3">
          <text className="ov1727-big" x={160} y={90}>best = 4</text>
          <text className="ov1727-cap" x={160} y={116}>Goal: largest all-1 submatrix after rearranging columns.</text>
        </g>
      </svg>
      <p className="ov1727-goal"><b>Goal:</b> the largest area of all-ones submatrix, when columns may be rearranged.</p>
    </div>
  )
}
