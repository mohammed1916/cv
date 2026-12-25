const css = `
.ov1699-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1699-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1699-st { opacity: 0; animation: ov1699-fade 12s linear infinite; }
.ov1699-st1 { animation-delay: 3s; }
.ov1699-st2 { animation-delay: 6s; }
.ov1699-st3 { animation-delay: 9s; }
@keyframes ov1699-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1699-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1699-hit { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1699-grp { fill: none; stroke: var(--primary); stroke-width: 1.8; stroke-dasharray: 5 3; }
.ov1699-tx { fill: var(--text); font: 600 12px ui-monospace, monospace; dominant-baseline: middle; }
.ov1699-hd { fill: var(--text-dim); font: 700 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1699-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1699-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1699-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1699-st { animation: none; opacity: 0; }
  .ov1699-st3 { opacity: 1; }
}
`

// Invented calls: (from, to, duration). Each call is filed under the unordered pair (smaller id, larger id).
const calls = [[1, 2, 30], [2, 1, 20], [3, 1, 10]]
const Calls = ({ cls = () => 'ov1699-row', pairs = null }) => calls.map((c, i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={34 + i * 28} width={300} height={24} rx={5} />
    <text className="ov1699-tx" x={22} y={46 + i * 28}>{`from ${c[0]}  to ${c[1]}  dur ${c[2]}`}</text>
    {pairs && <text className="ov1699-tx" x={220} y={46 + i * 28}>{pairs[i]}</text>}
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1699-root" role="img" aria-label="Sort each call's two people into a pair, then count the calls and add the durations for each pair.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <text className="ov1699-hd" x={22} y={22}>Calls</text>
        <g className="ov1699-st ov1699-st0">
          <Calls />
          <text className="ov1699-cap" x={160} y={130}>Three calls. Call 2 went from 2 to 1.</text>
          <text className="ov1699-cap" x={160} y={150}>Ignore direction: a call between 1 and 2 is one pair.</text>
        </g>
        <g className="ov1699-st ov1699-st1">
          <Calls cls={i => (i === 1 ? 'ov1699-hit' : 'ov1699-row')} pairs={['(1,2)', '(1,2)', '(1,3)']} />
          <text className="ov1699-cap" x={160} y={130}>Put the smaller id first: (2, 1) becomes (1, 2).</text>
          <text className="ov1699-cap" x={160} y={150}>Now the rows agree on the pair key.</text>
        </g>
        <g className="ov1699-st ov1699-st2">
          <Calls cls={i => (i < 2 ? 'ov1699-hit' : 'ov1699-row')} pairs={['(1,2)', '(1,2)', '(1,3)']} />
          <rect className="ov1699-grp" x={6} y={30} width={308} height={60} rx={8} />
          <text className="ov1699-cap" x={160} y={130}>Pair (1,2): count 2, total 30 + 20 = 50.</text>
          <text className="ov1699-cap" x={160} y={150}>Group by the pair, then COUNT and SUM.</text>
        </g>
        <g className="ov1699-st ov1699-st3">
          <text className="ov1699-tx" x={22} y={100}>pair (1,2)   calls 2   total 50</text>
          <text className="ov1699-tx" x={22} y={122}>pair (1,3)   calls 1   total 10</text>
          <text className="ov1699-cap" x={160} y={154}>Goal: one row per pair, sorted by person1 then person2.</text>
        </g>
      </svg>
      <p className="ov1699-goal"><b>Goal:</b> count calls and total their durations for each unordered pair of people.</p>
    </div>
  )
}
