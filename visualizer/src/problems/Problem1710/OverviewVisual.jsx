const css = `
.ov1710-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1710-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1710-st { opacity: 0; animation: ov1710-fade 12s linear infinite; }
.ov1710-st1 { animation-delay: 3s; }
.ov1710-st2 { animation-delay: 6s; }
.ov1710-st3 { animation-delay: 9s; }
@keyframes ov1710-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1710-type { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1710-used { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.4; }
.ov1710-box { fill: var(--primary); fill-opacity: .55; }
.ov1710-slot { fill: none; stroke: var(--border); stroke-width: 1.2; stroke-dasharray: 3 3; }
.ov1710-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1710-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1710-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1710-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1710-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1710-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1710-st { animation: none; opacity: 0; }
  .ov1710-st3 { opacity: 1; }
}
`

// Box types [count, units per box]: [1, 3], [2, 2], [3, 1]. Truck capacity is 4 boxes.
// Load the types with the most units per box first, until the truck is full.
const types = [[1, 3], [2, 2], [3, 1]]
const Types = ({ cls = () => 'ov1710-type', order = [0, 1, 2] }) => order.map((t, row) => (
  <g key={t}>
    <rect className={cls(t)} x={14} y={18 + row * 34} width={150} height={28} rx={6} />
    <text className="ov1710-tx" x={89} y={32 + row * 34}>{`${types[t][0]} boxes x ${types[t][1]} units`}</text>
  </g>
))
const Truck = ({ used }) => (
  <g>
    {[0, 1, 2, 3].map(i => (
      <rect key={i} className={i < used ? 'ov1710-box' : 'ov1710-slot'} x={190} y={18 + i * 20} width={90} height={16} rx={4} />
    ))}
    <text className="ov1710-lb" x={235} y={112}>{`truck: ${used} / 4`}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1710-root" role="img" aria-label="Load box types with the most units per box first until the truck holds its limit of boxes, and add up the units.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1710-st ov1710-st0">
          <Types />
          <Truck used={0} />
          <text className="ov1710-cap" x={100} y={122}>Truck holds 4 boxes.</text>
        </g>
        <g className="ov1710-st ov1710-st1">
          <Types order={[0, 1, 2]} />
          <Truck used={0} />
          <text className="ov1710-cap" x={100} y={122}>Sort by units per box: 3, then 2, then 1.</text>
        </g>
        <g className="ov1710-st ov1710-st2">
          <Types cls={t => (t < 2 ? 'ov1710-used' : 'ov1710-type')} />
          <Truck used={3} />
          <text className="ov1710-cap" x={100} y={122}>Take 1 of the 3-unit box and 2 of the 2-unit boxes.</text>
        </g>
        <g className="ov1710-st ov1710-st3">
          <Types cls={t => (t < 3 ? 'ov1710-used' : 'ov1710-type')} />
          <Truck used={4} />
          <text className="ov1710-big" x={100} y={70}>3 + 4 + 1 = 8</text>
          <text className="ov1710-cap" x={100} y={122}>Truck is full. Goal: maximum units loaded.</text>
        </g>
      </svg>
      <p className="ov1710-goal"><b>Goal:</b> load at most the truck's box limit, choosing the box types with the most units first.</p>
    </div>
  )
}
