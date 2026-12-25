const css = `
.ov1679-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1679-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1679-st { opacity: 0; animation: ov1679-fade 12s linear infinite; }
.ov1679-st1 { animation-delay: 3s; }
.ov1679-st2 { animation-delay: 6s; }
.ov1679-st3 { animation-delay: 9s; }
@keyframes ov1679-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1679-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1679-now { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1679-used { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1679-tray { fill: var(--surface2); stroke: var(--border); stroke-width: 1; stroke-dasharray: 2 3; }
.ov1679-arc { fill: none; stroke: var(--primary); stroke-width: 2; }
.ov1679-tx { fill: var(--text); font: 600 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1679-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1679-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1679-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1679-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1679-st { animation: none; opacity: 0; }
  .ov1679-st3 { opacity: 1; }
}
`

// nums = [2, 4, 3, 1, 5], k = 6. Each number looks for a waiting partner that makes 6.
const nums = [2, 4, 3, 1, 5]
const X = i => 22 + i * 60
const Nums = ({ cls = () => 'ov1679-cell' }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={X(i)} y={30} width={44} height={40} rx={7} />
    <text className="ov1679-tx" x={X(i) + 22} y={50}>{v}</text>
    <text className="ov1679-lb" x={X(i) + 22} y={84}>{i}</text>
  </g>
))
const Tray = ({ items }) => (
  <g>
    <rect className="ov1679-tray" x={60} y={124} width={210} height={44} rx={8} />
    <text className="ov1679-lb" x={165} y={116}>waiting for a partner</text>
    {items.map((v, i) => (
      <g key={i}>
        <rect className="ov1679-cell" x={74 + i * 52} y={132} width={40} height={28} rx={6} />
        <text className="ov1679-tx" x={94 + i * 52} y={146}>{v}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1679-root" role="img" aria-label="Scan numbers and pair each with a waiting partner that adds to k; count the pairs formed.">
      <style>{css}</style>
      <svg viewBox="0 0 330 190" aria-hidden="true">
        <g className="ov1679-st ov1679-st0">
          <Nums />
          <Tray items={[]} />
          <text className="ov1679-cap" x={165} y={184}>Target sum 6. Each number needs its partner 6 minus itself.</text>
        </g>
        <g className="ov1679-st ov1679-st1">
          <Nums cls={i => (i === 1 ? 'ov1679-now' : i === 0 ? 'ov1679-used' : 'ov1679-cell')} />
          <path className="ov1679-arc" d="M44 30 Q 92 -6 140 30" />
          <Tray items={[]} />
          <text className="ov1679-cap" x={165} y={184}>2 was waiting and 4 needs 2, so (2, 4) is 1 pair.</text>
        </g>
        <g className="ov1679-st ov1679-st2">
          <Nums cls={i => (i === 2 || i === 3 ? 'ov1679-now' : 'ov1679-cell')} />
          <Tray items={[3, 1]} />
          <text className="ov1679-cap" x={165} y={184}>3 needs 3 and 1 needs 5. Neither is waiting, so both wait.</text>
        </g>
        <g className="ov1679-st ov1679-st3">
          <Nums cls={i => (i === 4 ? 'ov1679-now' : 'ov1679-used')} />
          <path className="ov1679-arc" d="M262 30 Q 292 -6 322 30" />
          <Tray items={[3]} />
          <text className="ov1679-cap" x={165} y={184}>5 needs 1, which waits, so (1, 5) makes pair 2. Answer 2.</text>
        </g>
      </svg>
      <p className="ov1679-goal"><b>Goal:</b> form as many pairs as possible whose two values add to k, using each value once.</p>
    </div>
  )
}
