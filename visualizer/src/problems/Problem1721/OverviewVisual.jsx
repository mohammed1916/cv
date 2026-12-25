const css = `
.ov1721-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1721-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1721-st { opacity: 0; animation: ov1721-fade 12s linear infinite; }
.ov1721-st1 { animation-delay: 3s; }
.ov1721-st2 { animation-delay: 6s; }
.ov1721-st3 { animation-delay: 9s; }
@keyframes ov1721-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1721-node { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1721-first { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 2; }
.ov1721-second { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 2; }
.ov1721-link { stroke: var(--border); stroke-width: 1.6; }
.ov1721-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1721-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1721-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1721-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1721-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1721-st { animation: none; opacity: 0; }
  .ov1721-st3 { opacity: 1; }
}
`

// Linked list 1 -> 2 -> 3 -> 4 -> 5 with k = 2. Swap the k-th node from the front with the k-th from the back.
const vals = [1, 2, 3, 4, 5]
const X = i => 30 + i * 62
const List = ({ vs = vals, cls = () => 'ov1721-node' }) => vs.map((v, i) => (
  <g key={i}>
    {i < vs.length - 1 && <line className="ov1721-link" x1={X(i) + 18} y1={50} x2={X(i + 1) - 18} y2={50} />}
    <circle className={cls(i)} cx={X(i)} cy={50} r={17} />
    <text className="ov1721-tx" x={X(i)} y={50}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1721-root" role="img" aria-label="Find the k-th node from the front and the k-th node from the back of a linked list, then swap their values.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1721-st ov1721-st0">
          <List />
          <text className="ov1721-cap" x={160} y={100}>List 1 2 3 4 5, k = 2.</text>
          <text className="ov1721-cap" x={160} y={118}>Swap the 2nd node from the front and the 2nd from the back.</text>
        </g>
        <g className="ov1721-st ov1721-st1">
          <List cls={i => (i === 1 ? 'ov1721-first' : 'ov1721-node')} />
          <text className="ov1721-lb" x={X(1)} y={82}>first</text>
          <text className="ov1721-cap" x={160} y={112}>first is the node after k - 1 = 1 step: value 2.</text>
        </g>
        <g className="ov1721-st ov1721-st2">
          <List cls={i => (i === 1 ? 'ov1721-first' : i === 3 ? 'ov1721-second' : 'ov1721-node')} />
          <text className="ov1721-lb" x={X(3)} y={82}>second</text>
          <text className="ov1721-cap" x={160} y={112}>Move a tail to the end; second trails by the same gap: value 4.</text>
        </g>
        <g className="ov1721-st ov1721-st3">
          <List vs={[1, 4, 3, 2, 5]} cls={i => (i === 1 || i === 3 ? 'ov1721-second' : 'ov1721-node')} />
          <text className="ov1721-cap" x={160} y={100}>Swap values: list becomes 1 4 3 2 5.</text>
          <text className="ov1721-cap" x={160} y={118}>Goal: the k-th from each end trade places.</text>
        </g>
      </svg>
      <p className="ov1721-goal"><b>Goal:</b> swap the values of the k-th node from the start and the k-th node from the end.</p>
    </div>
  )
}
