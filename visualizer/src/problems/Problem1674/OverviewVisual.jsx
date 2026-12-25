const css = `
.ov1674-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1674-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1674-st { opacity: 0; animation: ov1674-fade 12s linear infinite; }
.ov1674-st1 { animation-delay: 3s; }
.ov1674-st2 { animation-delay: 6s; }
.ov1674-st3 { animation-delay: 9s; }
@keyframes ov1674-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1674-bar { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1674-best { fill: var(--primary); fill-opacity: .55; stroke: var(--primary); stroke-width: 1.5; }
.ov1674-band { fill: var(--primary); fill-opacity: .12; }
.ov1674-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; text-anchor: middle; }
.ov1674-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1674-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1674-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1674-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1674-st { animation: none; opacity: 0; }
  .ov1674-st3 { opacity: 1; }
}
`

// nums = [1, 2, 4, 3], limit = 4. Mirrored pairs: (1, 3) and (2, 4). Sums 2 to 8 are scored.
const cost = [3, 2, 1, 2, 1, 2, 3]
const base = 150
const X = s => 30 + (s - 2) * 40

const Axis = ({ cls }) => cost.map((c, i) => (
  <g key={i}>
    <rect className={cls(i + 2)} x={X(i + 2) - 14} y={base - c * 22} width={28} height={c * 22} rx={3} />
    <text className="ov1674-tx" x={X(i + 2)} y={base - c * 22 - 6}>{c}</text>
    <text className="ov1674-lb" x={X(i + 2)} y={base + 14}>{i + 2}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1674-root" role="img" aria-label="Score every target sum for mirrored pairs with a difference array, then take the cheapest sum.">
      <style>{css}</style>
      <svg viewBox="0 0 300 200" aria-hidden="true">
        <line x1={14} y1={base} x2={290} y2={base} stroke="var(--border)" strokeWidth={1.2} />
        <g className="ov1674-st ov1674-st0">
          <Axis cls={() => 'ov1674-bar'} />
          <text className="ov1674-cap" x={150} y={180}>Target sums 2 to 8. Each costs moves for every pair.</text>
        </g>
        <g className="ov1674-st ov1674-st1">
          <rect className="ov1674-band" x={X(2) - 14} y={20} width={X(7) - X(2) + 28} height={20} rx={4} />
          <Axis cls={() => 'ov1674-bar'} />
          <text className="ov1674-cap" x={150} y={180}>Pair (1, 3): sums 2 to 7 cost 1, and sum 4 costs 0.</text>
        </g>
        <g className="ov1674-st ov1674-st2">
          <rect className="ov1674-band" x={X(3) - 14} y={20} width={X(8) - X(3) + 28} height={20} rx={4} />
          <Axis cls={() => 'ov1674-bar'} />
          <text className="ov1674-cap" x={150} y={180}>Pair (2, 4): sums 3 to 8 cost 1, and sum 6 costs 0.</text>
        </g>
        <g className="ov1674-st ov1674-st3">
          <Axis cls={s => (s === 4 ? 'ov1674-best' : 'ov1674-bar')} />
          <text className="ov1674-cap" x={150} y={170}>Lowest cost at sum 4 (or 6): 1 move.</text>
          <text className="ov1674-cap" x={150} y={190}>Goal: one shared sum for every mirrored pair, cheapest wins.</text>
        </g>
      </svg>
      <p className="ov1674-goal"><b>Goal:</b> make each mirrored pair add to one common sum with the fewest changed values.</p>
    </div>
  )
}
