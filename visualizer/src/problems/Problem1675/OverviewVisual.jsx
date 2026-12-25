const css = `
.ov1675-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1675-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1675-st { opacity: 0; animation: ov1675-fade 12s linear infinite; }
.ov1675-st1 { animation-delay: 3s; }
.ov1675-st2 { animation-delay: 6s; }
.ov1675-st3 { animation-delay: 9s; }
@keyframes ov1675-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1675-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1675-top { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.8; }
.ov1675-low { fill: none; stroke: var(--text-dim); stroke-width: 1.8; stroke-dasharray: 4 3; }
.ov1675-tx { fill: var(--text); font: 600 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1675-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1675-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1675-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1675-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1675-st { animation: none; opacity: 0; }
  .ov1675-st3 { opacity: 1; }
}
`

// nums = [4, 1, 5]: odd values double, so the values become [4, 2, 10]. Each step halves the largest value.
const Vals = ({ vals, top = -1, low = -1 }) => vals.map((v, i) => (
  <g key={i}>
    <rect className={i === top ? 'ov1675-top' : 'ov1675-cell'} x={50 + i * 90} y={30} width={64} height={44} rx={8} />
    {i === low && <rect className="ov1675-low" x={44 + i * 90} y={24} width={76} height={56} rx={10} />}
    <text className="ov1675-tx" x={82 + i * 90} y={52}>{v}</text>
    <text className="ov1675-lb" x={82 + i * 90} y={96}>{['a', 'b', 'c'][i]}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1675-root" role="img" aria-label="Double odd values, then halve the largest value while the largest is even, tracking the smallest.">
      <style>{css}</style>
      <svg viewBox="0 0 330 190" aria-hidden="true">
        <g className="ov1675-st ov1675-st0">
          <Vals vals={[4, 2, 10]} />
          <text className="ov1675-cap" x={165} y={130}>Odd 1 and 5 were doubled to 2 and 10.</text>
          <text className="ov1675-cap" x={165} y={150}>Now every value can only be halved.</text>
        </g>
        <g className="ov1675-st ov1675-st1">
          <Vals vals={[4, 2, 10]} top={2} low={1} />
          <text className="ov1675-cap" x={165} y={130}>Largest 10 minus smallest 2 = deviation 8. Best = 8.</text>
          <text className="ov1675-cap" x={165} y={150}>Halve the largest, since it is even.</text>
        </g>
        <g className="ov1675-st ov1675-st2">
          <Vals vals={[4, 2, 5]} top={2} low={1} />
          <text className="ov1675-cap" x={165} y={130}>10 became 5 and it is now the largest.</text>
          <text className="ov1675-cap" x={165} y={150}>Values: 4, 2, 5. Largest minus smallest = 3.</text>
        </g>
        <g className="ov1675-st ov1675-st3">
          <Vals vals={[4, 2, 5]} top={2} low={1} />
          <text className="ov1675-cap" x={165} y={130}>5 is odd, so no halving is possible. Stop.</text>
          <text className="ov1675-cap" x={165} y={150}>Best = min(8, 3) = 3.</text>
        </g>
      </svg>
      <p className="ov1675-goal"><b>Goal:</b> shrink the gap between the largest and smallest value to the minimum possible deviation.</p>
    </div>
  )
}
