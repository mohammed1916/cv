export default function OverviewVisual() {
  const prices = [2, 4, 3, 5]
  return (
    <div className="ov2921" role="img" aria-label="Three indices with strictly rising prices form a triplet; a running best keeps the search fast">
      <style>{`
        .ov2921 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2921 .row { display: flex; gap: 10px; }
        .ov2921 .c { width: 52px; text-align: center; padding: 8px 0; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2921 .ptr { font-size: 11px; color: var(--primary); animation: ov2921-scan 4s steps(4, end) infinite; }
        .ov2921 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2921-scan { 0% { transform: translateX(0) } 25% { transform: translateX(62px) } 50% { transform: translateX(124px) } 75%, 100% { transform: translateX(186px) } }
        @media (prefers-reduced-motion: reduce) { .ov2921 * { animation: none !important } }
      `}</style>
      <div className="row">
        {prices.map((p, i) => <div key={i} className="c">price {p}</div>)}
      </div>
      <div className="ptr" aria-hidden="true">▲ scanning middle index</div>
      <div className="info">strictly increasing prices, maximise the profit triplet, large input</div>
    </div>
  )
}
