export default function OverviewVisual() {
  const toppings = [['Cheese', 2], ['Ham', 3], ['Olive', 1]]
  const combo = toppings.reduce((s, [, c]) => s + c, 0)
  return (
    <div className="ov3050" role="img" aria-label="Every three-topping combination gets a price, and the results are listed from cheapest to dearest">
      <style>{`
        .ov3050 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3050 .row { display: flex; gap: 6px; }
        .ov3050 .t { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3050 .plus { color: var(--text-dim); align-self: center; }
        .ov3050 .sum { color: var(--primary); font-weight: 700; animation: ov3050-s 3.2s ease-in-out infinite; }
        .ov3050 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3050-s { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3050 * { animation: none !important } }
      `}</style>
      <div className="row">
        {toppings.map(([n, c], i) => [
          <span key={n} className="t">{n} {c}</span>,
          i < toppings.length - 1 ? <span key={`p${n}`} className="plus">+</span> : null,
        ])}
      </div>
      <div className="sum">base + sum of toppings = {combo + 10}</div>
      <div className="info">price each combination, then sort by cost</div>
    </div>
  )
}
