export default function OverviewVisual() {
  const costs = [-2, 3, 4, -1, 5]
  const products = []
  for (let i = 0; i < costs.length; i++) for (let j = i + 1; j < costs.length; j++) for (let k = j + 1; k < costs.length; k++) products.push(costs[i] * costs[j] * costs[k])
  const best = products.sort((a, b) => b - a).slice(0, 3)
  return (
    <div className="ov2973" role="img" aria-label="For each node, look at the costs in its subtree and take the best three-value products as its coin count">
      <style>{`
        .ov2973 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2973 .row { display: flex; gap: 6px; }
        .ov2973 .c { width: 34px; text-align: center; padding: 5px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2973 .sub { border: 2px solid var(--primary); border-radius: 10px; padding: 6px; display: flex; gap: 6px; animation: ov2973-glow 3.6s ease-in-out infinite; }
        .ov2973 .prod { display: flex; gap: 8px; color: var(--primary); font-weight: 700; }
        .ov2973 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2973-glow { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2973 * { animation: none !important } }
      `}</style>
      <div className="sub">{costs.map((c, i) => <div key={i} className="c">{c}</div>)}</div>
      <div className="prod">{best.map((b, i) => <span key={i}>{b}</span>)}</div>
      <div className="info">coins for a node = best products of three costs in its subtree, or 0</div>
    </div>
  )
}
