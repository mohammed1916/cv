const css = `
.ov1686-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1686-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1686-st { opacity: 0; animation: ov1686-fade 12s linear infinite; }
.ov1686-st1 { animation-delay: 3s; }
.ov1686-st2 { animation-delay: 6s; }
.ov1686-st3 { animation-delay: 9s; }
@keyframes ov1686-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1686-stone { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1686-hot { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1686-alice { fill: var(--primary); fill-opacity: .55; }
.ov1686-bob { fill: none; stroke: var(--text); stroke-width: 1.6; stroke-dasharray: 4 3; }
.ov1686-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1686-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1686-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1686-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1686-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1686-st { animation: none; opacity: 0; }
  .ov1686-st3 { opacity: 1; }
}
`

// Stone A: Alice 1, Bob 2 (combined 3). Stone B: Alice 3, Bob 1 (combined 4).
// Order by combined value: B, then A. Alice takes B (3), Bob takes A (2). Alice 3 > Bob 2.
const Stones = ({ cls = () => 'ov1686-stone' }) => (
  <g>
    <g>
      <rect className={cls('A')} x={40} y={30} width={96} height={46} rx={10} />
      <text className="ov1686-tx" x={88} y={47}>A  a1 b2</text>
      <text className="ov1686-lb" x={88} y={66}>combined 3</text>
    </g>
    <g>
      <rect className={cls('B')} x={184} y={30} width={96} height={46} rx={10} />
      <text className="ov1686-tx" x={232} y={47}>B  a3 b1</text>
      <text className="ov1686-lb" x={232} y={66}>combined 4</text>
    </g>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1686-root" role="img" aria-label="Rank stones by combined value, then take turns, Alice first, and compare the two totals.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1686-st ov1686-st0">
          <Stones />
          <text className="ov1686-cap" x={160} y={116}>Each stone has a value for Alice and one for Bob.</text>
          <text className="ov1686-cap" x={160} y={134}>Both players rank stones by the sum of the two values.</text>
        </g>
        <g className="ov1686-st ov1686-st1">
          <Stones cls={s => (s === 'B' ? 'ov1686-hot' : 'ov1686-stone')} />
          <text className="ov1686-lb" x={160} y={96}>order: B (4), then A (3)</text>
          <text className="ov1686-cap" x={160} y={134}>Highest combined value is picked first.</text>
        </g>
        <g className="ov1686-st ov1686-st2">
          <Stones cls={s => (s === 'B' ? 'ov1686-alice' : 'ov1686-bob')} />
          <text className="ov1686-cap" x={160} y={116}>Alice takes B and gets a3 = 3.</text>
          <text className="ov1686-cap" x={160} y={134}>Bob takes A and gets b2 = 2.</text>
        </g>
        <g className="ov1686-st ov1686-st3">
          <text className="ov1686-tx" x={160} y={96}>Alice 3 vs Bob 2</text>
          <text className="ov1686-cap" x={160} y={116}>Alice has the larger total: answer 1.</text>
          <text className="ov1686-cap" x={160} y={134}>Goal: 1 if Alice wins, -1 if Bob wins, 0 on a tie.</text>
        </g>
      </svg>
      <p className="ov1686-goal"><b>Goal:</b> with alternating picks by combined value, decide who collects the larger total.</p>
    </div>
  )
}
