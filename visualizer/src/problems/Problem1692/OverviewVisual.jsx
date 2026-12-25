const css = `
.ov1692-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1692-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1692-st { opacity: 0; animation: ov1692-fade 12s linear infinite; }
.ov1692-st1 { animation-delay: 3s; }
.ov1692-st2 { animation-delay: 6s; }
.ov1692-st3 { animation-delay: 9s; }
@keyframes ov1692-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1692-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1692-hit { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.8; }
.ov1692-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1692-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1692-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1692-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1692-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1692-st { animation: none; opacity: 0; }
  .ov1692-st3 { opacity: 1; }
}
`

// Table S(n, k): ways to split n candies into k non-empty bags. Each new candy joins one of k bags, or opens a new bag.
// Cell (n, k) = k * S(n-1, k) + S(n-1, k-1). The target is n = 4, k = 2.
const table = [
  [1, null],
  [1, 1],
  [1, 3],
  [1, 7],
]
const rows = [1, 2, 3, 4]
const Grid = ({ upto, hit = null }) => (
  <g>
    <text className="ov1692-lb" x={44} y={28}>k = 1</text>
    <text className="ov1692-lb" x={120} y={28}>k = 2</text>
    {rows.map((n, r) => (
      <g key={n}>
        <text className="ov1692-lb" x={14} y={52 + r * 34}>{`n=${n}`}</text>
        {[0, 1].map(c => {
          const shown = r < upto && table[r][c] !== null
          const isHit = hit && hit[0] === r && hit[1] === c
          return (
            <g key={c}>
              <rect className={isHit ? 'ov1692-hit' : 'ov1692-cell'} x={36 + c * 76} y={36 + r * 34} width={64} height={28} rx={6} />
              {shown && <text className="ov1692-tx" x={68 + c * 76} y={50 + r * 34}>{table[r][c]}</text>}
            </g>
          )
        })}
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1692-root" role="img" aria-label="Fill a table where each candy either joins one of k bags or starts a new bag.">
      <style>{css}</style>
      <svg viewBox="0 0 260 200" aria-hidden="true">
        <g className="ov1692-st ov1692-st0">
          <Grid upto={1} hit={[0, 0]} />
          <text className="ov1692-cap" x={130} y={186}>n = 1 candy, one bag: 1 way.</text>
        </g>
        <g className="ov1692-st ov1692-st1">
          <Grid upto={2} hit={[1, 1]} />
          <text className="ov1692-cap" x={130} y={186}>n = 2: two candies in two bags: 1 way.</text>
        </g>
        <g className="ov1692-st ov1692-st2">
          <Grid upto={3} hit={[2, 1]} />
          <text className="ov1692-cap" x={130} y={186}>n = 3, k = 2: 2 x 1 + 1 = 3 ways.</text>
        </g>
        <g className="ov1692-st ov1692-st3">
          <Grid upto={4} hit={[3, 1]} />
          <text className="ov1692-cap" x={130} y={186}>n = 4, k = 2: 2 x 3 + 1 = 7. Goal: answer 7.</text>
        </g>
      </svg>
      <p className="ov1692-goal"><b>Goal:</b> count ways to split n distinct candies into k non-empty unlabeled bags, modulo 1000000007.</p>
    </div>
  )
}
