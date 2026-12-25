const css = `
.ov1690-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1690-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1690-st { opacity: 0; animation: ov1690-fade 12s linear infinite; }
.ov1690-st1 { animation-delay: 3s; }
.ov1690-st2 { animation-delay: 6s; }
.ov1690-st3 { animation-delay: 9s; }
@keyframes ov1690-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1690-s { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1690-in { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1690-out { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1690-arrow { fill: none; stroke: var(--primary); stroke-width: 1.8; }
.ov1690-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1690-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1690-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1690-big { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1690-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1690-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1690-st { animation: none; opacity: 0; }
  .ov1690-st3 { opacity: 1; }
}
`

// stones = [5, 3, 1]. A player removes an end stone and scores the rest, minus the best the opponent then gets.
const stones = [5, 3, 1]
const Row = ({ cls = () => 'ov1690-s' }) => stones.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={36 + i * 70} y={34} width={56} height={44} rx={8} />
    <text className="ov1690-tx" x={64 + i * 70} y={56}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1690-root" role="img" aria-label="Remove an end stone each turn; the score is what remains minus the best the opponent can then take. Fill the table of sub-rows from short to long.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1690-st ov1690-st0">
          <Row />
          <text className="ov1690-cap" x={160} y={110}>Single stones: nothing left to take, so the value is 0.</text>
          <text className="ov1690-cap" x={160} y={128}>Fill the table for longer and longer runs of stones.</text>
        </g>
        <g className="ov1690-st ov1690-st1">
          <Row cls={i => (i >= 1 ? 'ov1690-in' : 'ov1690-out')} />
          <text className="ov1690-cap" x={160} y={100}>Run [3, 1]: take 3 leaves 1 (score 1), take 1 leaves 3 (score 3).</text>
          <text className="ov1690-cap" x={160} y={118}>Best for this run = 3.</text>
        </g>
        <g className="ov1690-st ov1690-st2">
          <Row />
          <text className="ov1690-cap" x={160} y={100}>Full row: take 5 leaves [3, 1] = 4, minus their best 3 = 1.</text>
          <text className="ov1690-cap" x={160} y={118}>Take 1 leaves [5, 3] = 8, minus their best 5 = 3. Best = 3.</text>
        </g>
        <g className="ov1690-st ov1690-st3">
          <text className="ov1690-big" x={160} y={96}>3</text>
          <text className="ov1690-cap" x={160} y={118}>Goal: first player's best score difference, here 3.</text>
        </g>
      </svg>
      <p className="ov1690-goal"><b>Goal:</b> return the best score difference the first player can force from a row of stones.</p>
    </div>
  )
}
