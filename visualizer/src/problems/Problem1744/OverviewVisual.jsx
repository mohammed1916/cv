const css = `
.ov1744-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1744-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1744-st { opacity: 0; animation: ov1744-fade 12s linear infinite; }
.ov1744-st1 { animation-delay: 3s; }
.ov1744-st2 { animation-delay: 6s; }
.ov1744-st3 { animation-delay: 9s; }
@keyframes ov1744-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1744-pile { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1744-fav { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.6; }
.ov1744-eat { fill: var(--primary); fill-opacity: .15; stroke: var(--primary); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1744-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1744-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1744-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1744-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1744-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1744-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1744-st { animation: none; opacity: 0; }
  .ov1744-st3 { opacity: 1; }
}
`

// Candy piles (types 0 to 4): 7, 4, 5, 3, 8. Query [type 0, day 2, cap 2]: eat 1 to 2 candies per day, starting day 0.
// By the end of day 2 you have eaten at least 3 candies and at most 6, so you can still be on type 0 that day if you ate
// at least one from it and at most 6 in total before it.
const piles = [7, 4, 5, 3, 8]
const W = c => c * 9
const Piles = ({ cls = () => 'ov1744-pile', upto = 5 }) => {
  let x = 14
  return piles.slice(0, upto).map((c, i) => {
    const el = (
      <g key={i}>
        <rect className={cls(i)} x={x} y={36} width={W(c) - 2} height={34} rx={5} />
        <text className="ov1744-tx" x={x + (W(c) - 2) / 2} y={53}>{c}</text>
        <text className="ov1744-lb" x={x + (W(c) - 2) / 2} y={84}>{`t${i}`}</text>
      </g>
    )
    x += W(c)
    return el
  })
}

export default function OverviewVisual() {
  return (
    <div className="ov1744-root" role="img" aria-label="Lay the candy types end to end as prefix totals; a favourite type can be eaten on a given day if the day's eating range overlaps that type's span.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1744-st ov1744-st0">
          <Piles />
          <text className="ov1744-cap" x={160} y={112}>Types laid end to end. Prefix sums mark where each starts.</text>
        </g>
        <g className="ov1744-st ov1744-st1">
          <Piles cls={i => (i === 0 ? 'ov1744-fav' : 'ov1744-pile')} />
          <text className="ov1744-cap" x={160} y={112}>Type 0 covers candies 1 to 7.</text>
        </g>
        <g className="ov1744-st ov1744-st2">
          <Piles cls={i => (i === 0 ? 'ov1744-fav' : 'ov1744-eat')} />
          <text className="ov1744-cap" x={160} y={112}>By day 2 you eat 3 to 6 candies, so type 0 works.</text>
        </g>
        <g className="ov1744-st ov1744-st3">
          <text className="ov1744-big" x={160} y={70}>true</text>
          <text className="ov1744-cap" x={160} y={100}>Goal: can you eat a favourite type on a given day?</text>
        </g>
      </svg>
      <p className="ov1744-goal"><b>Goal:</b> for each query, decide whether the favourite type can be eaten on the given day under the daily cap.</p>
    </div>
  )
}
