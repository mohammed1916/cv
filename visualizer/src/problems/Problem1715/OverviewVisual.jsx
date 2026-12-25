const css = `
.ov1715-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1715-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1715-st { opacity: 0; animation: ov1715-fade 12s linear infinite; }
.ov1715-st1 { animation-delay: 3s; }
.ov1715-st2 { animation-delay: 6s; }
.ov1715-st3 { animation-delay: 9s; }
@keyframes ov1715-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1715-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1715-hit { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1715-miss { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1715-tx { fill: var(--text); font: 600 12px ui-monospace, monospace; dominant-baseline: middle; }
.ov1715-hd { fill: var(--text-dim); font: 700 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1715-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1715-big { fill: var(--text); font: 700 18px system-ui, sans-serif; text-anchor: middle; }
.ov1715-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1715-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1715-st { animation: none; opacity: 0; }
  .ov1715-st3 { opacity: 1; }
}
`

// Invented rows. Box: apples, oranges, chest. Chest c1 holds 5 apples and 4 oranges. Box 2 has no chest.
const boxes = [['box 1', '2', '3', 'c1'], ['box 2', '1', '0', '-']]
const Boxes = ({ cls = () => 'ov1715-row' }) => boxes.map((b, i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={28 + i * 30} width={300} height={24} rx={5} />
    <text className="ov1715-tx" x={20} y={40 + i * 30}>{`${b[0]}   apples ${b[1]}   oranges ${b[2]}   chest ${b[3]}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1715-root" role="img" aria-label="Add each box's fruit to its chest's fruit when it has one, using 0 when it does not, then sum every box.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <text className="ov1715-hd" x={20} y={16}>Boxes (left join to chests)</text>
        <g className="ov1715-st ov1715-st0">
          <Boxes />
          <text className="ov1715-cap" x={160} y={100}>Chest c1: apples 5, oranges 4.</text>
          <text className="ov1715-cap" x={160} y={118}>Box 2 points to no chest, so it keeps its own fruit.</text>
        </g>
        <g className="ov1715-st ov1715-st1">
          <Boxes cls={i => (i === 0 ? 'ov1715-hit' : 'ov1715-row')} />
          <text className="ov1715-cap" x={160} y={100}>Box 1 with c1: apples 2 + 5 = 7, oranges 3 + 4 = 7.</text>
        </g>
        <g className="ov1715-st ov1715-st2">
          <Boxes cls={i => (i === 1 ? 'ov1715-miss' : 'ov1715-hit')} />
          <text className="ov1715-cap" x={160} y={100}>Box 2 has no chest: COALESCE adds 0.</text>
          <text className="ov1715-cap" x={160} y={118}>Its totals stay apples 1, oranges 0.</text>
        </g>
        <g className="ov1715-st ov1715-st3">
          <text className="ov1715-big" x={160} y={92}>apples 8 and oranges 7</text>
          <text className="ov1715-cap" x={160} y={118}>Goal: total of each fruit across all boxes, with chests added.</text>
        </g>
      </svg>
      <p className="ov1715-goal"><b>Goal:</b> the total apples and total oranges over all boxes, including the chests they point to.</p>
    </div>
  )
}
