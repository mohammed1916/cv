const css = `
.ov1718-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1718-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1718-st { opacity: 0; animation: ov1718-fade 12s linear infinite; }
.ov1718-st1 { animation-delay: 3s; }
.ov1718-st2 { animation-delay: 6s; }
.ov1718-st3 { animation-delay: 9s; }
@keyframes ov1718-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1718-slot { fill: none; stroke: var(--border); stroke-width: 1.2; stroke-dasharray: 3 3; }
.ov1718-fill { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1718-pair { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.6; }
.ov1718-arc { fill: none; stroke: var(--primary); stroke-width: 1.8; }
.ov1718-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1718-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1718-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1718-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1718-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1718-st { animation: none; opacity: 0; }
  .ov1718-st3 { opacity: 1; }
}
`

// n = 3: values 1, 2, 3 each appear twice, 2 apart by their value (1 sits alone at the centre).
// Fill slots 0..4 left to right, trying the largest value first and backtracking if a gap cannot be filled.
const Slots = ({ vals = [], hot = [] }) => [0, 1, 2, 3, 4].map(i => (
  <g key={i}>
    <rect className={vals[i] ? (hot.includes(i) ? 'ov1718-pair' : 'ov1718-fill') : 'ov1718-slot'} x={18 + i * 58} y={44} width={46} height={40} rx={7} />
    <text className="ov1718-tx" x={41 + i * 58} y={64}>{vals[i] || ''}</text>
    <text className="ov1718-lb" x={41 + i * 58} y={100}>{i}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1718-root" role="img" aria-label="Fill the sequence left to right with the largest unused value whose two copies fit, backtracking when a gap cannot be closed.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1718-st ov1718-st0">
          <Slots />
          <text className="ov1718-cap" x={160} y={130}>Five slots. Each value k appears twice, k slots apart.</text>
          <text className="ov1718-cap" x={160} y={148}>The value 1 needs no gap; it sits alone at its slot.</text>
        </g>
        <g className="ov1718-st ov1718-st1">
          <Slots vals={[3, 0, 0, 3, 0]} hot={[0, 3]} />
          <text className="ov1718-cap" x={160} y={130}>Place 3 at slots 0 and 3: a gap of 3.</text>
          <text className="ov1718-cap" x={160} y={148}>Slot 1 is next; 3 is used, so try 2, then 1.</text>
        </g>
        <g className="ov1718-st ov1718-st2">
          <Slots vals={[3, 1, 0, 3, 0]} hot={[1]} />
          <text className="ov1718-cap" x={160} y={130}>2 would need slot 3 too, which is used. Place 1 at slot 1.</text>
        </g>
        <g className="ov1718-st ov1718-st3">
          <Slots vals={[3, 1, 2, 3, 2]} hot={[2, 4]} />
          <text className="ov1718-cap" x={160} y={130}>2 at slots 2 and 4 fits. Result [3, 1, 2, 3, 2].</text>
          <text className="ov1718-cap" x={160} y={148}>Goal: a sequence where each k repeats k apart.</text>
        </g>
      </svg>
      <p className="ov1718-goal"><b>Goal:</b> build a sequence where each value k appears twice, k positions apart, filling the first unused slot first.</p>
    </div>
  )
}
