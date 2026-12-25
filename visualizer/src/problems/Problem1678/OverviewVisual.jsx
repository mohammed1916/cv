const css = `
.ov1678-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1678-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1678-st { opacity: 0; animation: ov1678-fade 12s linear infinite; }
.ov1678-st1 { animation-delay: 3s; }
.ov1678-st2 { animation-delay: 6s; }
.ov1678-st3 { animation-delay: 9s; }
@keyframes ov1678-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1678-tok { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1678-now { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1678-out { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.2; }
.ov1678-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1678-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1678-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1678-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1678-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1678-st { animation: none; opacity: 0; }
  .ov1678-st3 { opacity: 1; }
}
`

// Command G()(al)()G. Tokens: G -> G, () -> o, (al) -> al.
const tokens = [['G', 'G'], ['()', 'o'], ['(al)', 'al'], ['()', 'o'], ['G', 'G']]
const TokRow = ({ cur = -1 }) => tokens.map(([t], i) => (
  <g key={i}>
    <rect className={i === cur ? 'ov1678-now' : 'ov1678-tok'} x={10 + i * 62} y={20} width={54} height={34} rx={6} />
    <text className="ov1678-tx" x={37 + i * 62} y={37}>{t}</text>
    {i === cur && <text className="ov1678-lb" x={37 + i * 62} y={68}>i</text>}
  </g>
))
const Out = ({ text }) => (
  <g>
    <rect className="ov1678-out" x={60} y={120} width={200} height={34} rx={6} />
    <text className="ov1678-tx" x={160} y={137}>{text || ' '}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1678-root" role="img" aria-label="Read the command token by token: G stays G, () becomes o and (al) becomes al.">
      <style>{css}</style>
      <svg viewBox="0 0 330 190" aria-hidden="true">
        <g className="ov1678-st ov1678-st0">
          <TokRow />
          <Out text="" />
          <text className="ov1678-cap" x={165} y={178}>Output starts empty. Read the command left to right.</text>
        </g>
        <g className="ov1678-st ov1678-st1">
          <TokRow cur={0} />
          <Out text="G" />
          <text className="ov1678-cap" x={165} y={178}>G is a single letter, so it outputs G.</text>
        </g>
        <g className="ov1678-st ov1678-st2">
          <TokRow cur={2} />
          <Out text="Goal" />
          <text className="ov1678-cap" x={165} y={178}>Earlier () gave o, then (al) appends al: Goal so far.</text>
        </g>
        <g className="ov1678-st ov1678-st3">
          <TokRow cur={4} />
          <Out text="GoaloG" />
          <text className="ov1678-cap" x={165} y={178}>Goal: last token G outputs G. Result: GoaloG.</text>
        </g>
      </svg>
      <p className="ov1678-goal"><b>Goal:</b> turn each token into its text and join the pieces in order.</p>
    </div>
  )
}
