const css = `
.ov1687-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1687-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1687-st { opacity: 0; animation: ov1687-fade 12s linear infinite; }
.ov1687-st1 { animation-delay: 3s; }
.ov1687-st2 { animation-delay: 6s; }
.ov1687-st3 { animation-delay: 9s; }
@keyframes ov1687-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1687-pa { fill: var(--primary); fill-opacity: .45; }
.ov1687-pb { fill: var(--surface2); stroke: var(--text-dim); stroke-width: 1.2; }
.ov1687-trip { fill: none; stroke: var(--primary); stroke-width: 2; }
.ov1687-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1687-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1687-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1687-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1687-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1687-st { animation: none; opacity: 0; }
  .ov1687-st3 { opacity: 1; }
}
`

// Three boxes in order with ports [1, 1, 2]. A trip costs 2, plus 1 for each port change inside it.
const ports = [1, 1, 2]
const Boxes = ({ cls = () => 'ov1687-pb' }) => ports.map((p, i) => (
  <g key={i}>
    <rect className={cls(i)} x={30 + i * 96} y={40} width={80} height={44} rx={8} />
    <text className="ov1687-tx" x={70 + i * 96} y={56}>{`box ${i + 1}`}</text>
    <text className="ov1687-lb" x={70 + i * 96} y={74}>{`port ${p}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1687-root" role="img" aria-label="Cut the ordered boxes into consecutive trips; each trip costs 2 plus one per port change, and the cheapest cut wins.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1687-st ov1687-st0">
          <Boxes />
          <text className="ov1687-cap" x={160} y={116}>Boxes must ship in order, in consecutive trips.</text>
          <text className="ov1687-cap" x={160} y={134}>Each trip costs 2, plus 1 per port change inside it.</text>
        </g>
        <g className="ov1687-st ov1687-st1">
          <path className="ov1687-trip" d="M24 34 L186 34 L186 92 L24 92 Z" />
          <Boxes cls={i => (i < 2 ? 'ov1687-pa' : 'ov1687-pb')} />
          <text className="ov1687-cap" x={160} y={116}>Trip 1 holds boxes 1 and 2, both port 1: cost 2.</text>
          <text className="ov1687-cap" x={160} y={134}>Trip 2 holds box 3 alone: cost 2, total 4.</text>
        </g>
        <g className="ov1687-st ov1687-st2">
          <path className="ov1687-trip" d="M24 34 L282 34 L282 92 L24 92 Z" />
          <Boxes cls={() => 'ov1687-pa'} />
          <text className="ov1687-cap" x={160} y={116}>One trip for all three: 2 + 1 port change (1 to 2) = 3.</text>
          <text className="ov1687-cap" x={160} y={134}>Compare against the cheapest cut for each prefix.</text>
        </g>
        <g className="ov1687-st ov1687-st3">
          <Boxes cls={() => 'ov1687-pa'} />
          <text className="ov1687-cap" x={160} y={116}>Cheapest total is 3, from a single trip.</text>
          <text className="ov1687-cap" x={160} y={134}>Goal: the fewest trip-costs over all ways to cut the boxes.</text>
        </g>
      </svg>
      <p className="ov1687-goal"><b>Goal:</b> pick consecutive trips that respect the box and weight limits, minimising the total cost.</p>
    </div>
  )
}
