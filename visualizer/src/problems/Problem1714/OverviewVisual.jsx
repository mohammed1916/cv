const css = `
.ov1714-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1714-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1714-st { opacity: 0; animation: ov1714-fade 12s linear infinite; }
.ov1714-st1 { animation-delay: 3s; }
.ov1714-st2 { animation-delay: 6s; }
.ov1714-st3 { animation-delay: 9s; }
@keyframes ov1714-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1714-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1714-hit { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.8; }
.ov1714-hit2 { fill: var(--primary); fill-opacity: .15; stroke: var(--primary); stroke-width: 1.8; stroke-dasharray: 5 3; }
.ov1714-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1714-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1714-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1714-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1714-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1714-st { animation: none; opacity: 0; }
  .ov1714-st3 { opacity: 1; }
}
`

// nums = [2, 4, 6, 8, 10]. Query [start, step]: visit start, start + step, ... while inside the array, and add.
const nums = [2, 4, 6, 8, 10]
const X = i => 26 + i * 58
const Arr = ({ cls = () => 'ov1714-c' }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={X(i) - 22} y={34} width={44} height={38} rx={7} />
    <text className="ov1714-tx" x={X(i)} y={53}>{v}</text>
    <text className="ov1714-lb" x={X(i)} y={86}>{i}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1714-root" role="img" aria-label="For each query, add the values at start, start plus step, and so on while the index stays inside the array.">
      <style>{css}</style>
      <svg viewBox="0 0 320 160" aria-hidden="true">
        <g className="ov1714-st ov1714-st0">
          <Arr />
          <text className="ov1714-cap" x={160} y={120}>Queries are [start, step]. Each adds a stride of values.</text>
          <text className="ov1714-cap" x={160} y={138}>Stop when the index would leave the array.</text>
        </g>
        <g className="ov1714-st ov1714-st1">
          <Arr cls={i => (i % 2 === 0 ? 'ov1714-hit' : 'ov1714-c')} />
          <text className="ov1714-cap" x={160} y={120}>Query [0, 2]: indices 0, 2, 4. 2 + 6 + 10 = 18.</text>
        </g>
        <g className="ov1714-st ov1714-st2">
          <Arr cls={i => (i === 1 || i === 4 ? 'ov1714-hit2' : 'ov1714-c')} />
          <text className="ov1714-cap" x={160} y={120}>Query [1, 3]: indices 1, 4. 4 + 10 = 14.</text>
        </g>
        <g className="ov1714-st ov1714-st3">
          <Arr />
          <text className="ov1714-cap" x={160} y={120}>Answers in query order: [18, 14].</text>
          <text className="ov1714-cap" x={160} y={138}>Goal: one stride-sum per query, modulo 1000000007.</text>
        </g>
      </svg>
      <p className="ov1714-goal"><b>Goal:</b> the sum of values along each query's stride, one answer per query.</p>
    </div>
  )
}
