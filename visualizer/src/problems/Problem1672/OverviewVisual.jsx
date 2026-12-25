const css = `
.ov1672-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1672-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1672-st { opacity: 0; animation: ov1672-fade 12s linear infinite; }
.ov1672-st1 { animation-delay: 3s; }
.ov1672-st2 { animation-delay: 6s; }
.ov1672-st3 { animation-delay: 9s; }
@keyframes ov1672-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1672-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1672-sum { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1672-best { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1672-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1672-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: start; dominant-baseline: middle; }
.ov1672-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1672-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1672-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1672-st { animation: none; opacity: 0; }
  .ov1672-st3 { opacity: 1; }
}
`

// accounts = [[2, 5], [7, 1, 3], [4, 4]]; row totals 7, 11, 8.
const rows = [[2, 5], [7, 1, 3], [4, 4]]
const totals = rows.map(r => r.reduce((s, v) => s + v, 0))

const Row = ({ r, y, showTotal, best }) => (
  <g>
    <text className="ov1672-lb" x={14} y={y + 15}>C{r + 1}</text>
    {rows[r].map((v, i) => (
      <g key={i}>
        <rect className="ov1672-cell" x={48 + i * 40} y={y} width={34} height={30} rx={5} />
        <text className="ov1672-tx" x={65 + i * 40} y={y + 15}>{v}</text>
      </g>
    ))}
    <rect className={best ? 'ov1672-best' : 'ov1672-sum'} x={260} y={y} width={80} height={30} rx={6} />
    <text className="ov1672-tx" x={300} y={y + 15}>{showTotal ? `= ${totals[r]}` : '?'}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1672-root" role="img" aria-label="Add each customer's balances, then keep the largest row total.">
      <style>{css}</style>
      <svg viewBox="0 0 360 200" aria-hidden="true">
        <text className="ov1672-lb" x={260} y={14}>row total</text>
        <g className="ov1672-st ov1672-st0">
          <Row r={0} y={24} showTotal={false} />
          <Row r={1} y={64} showTotal={false} />
          <Row r={2} y={104} showTotal={false} />
          <text className="ov1672-cap" x={180} y={170}>Best starts at 0. Each customer row gets summed.</text>
        </g>
        <g className="ov1672-st ov1672-st1">
          <Row r={0} y={24} showTotal />
          <Row r={1} y={64} showTotal={false} />
          <Row r={2} y={104} showTotal={false} />
          <text className="ov1672-cap" x={180} y={170}>C1: 2 + 5 = 7. Best becomes 7.</text>
        </g>
        <g className="ov1672-st ov1672-st2">
          <Row r={0} y={24} showTotal />
          <Row r={1} y={64} showTotal best />
          <Row r={2} y={104} showTotal={false} />
          <text className="ov1672-cap" x={180} y={170}>C2: 7 + 1 + 3 = 11 beats 7. Best becomes 11.</text>
        </g>
        <g className="ov1672-st ov1672-st3">
          <Row r={0} y={24} showTotal />
          <Row r={1} y={64} showTotal best />
          <Row r={2} y={104} showTotal />
          <text className="ov1672-cap" x={180} y={160}>C3: 4 + 4 = 8 does not beat 11.</text>
          <text className="ov1672-cap" x={180} y={180}>Goal reached: return 11, the richest customer.</text>
        </g>
      </svg>
      <p className="ov1672-goal"><b>Goal:</b> return the largest total balance held by any one customer.</p>
    </div>
  )
}
