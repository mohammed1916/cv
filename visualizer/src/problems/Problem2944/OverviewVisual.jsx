export default function OverviewVisual() {
  const prices = [3, 1, 2, 5, 4]
  return (
    <div className="ov2944" role="img" aria-label="Buying a fruit makes the next few fruits free; choose which fruits to buy for the lowest total">
      <style>{`
        .ov2944 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2944 .row { display: flex; gap: 6px; }
        .ov2944 .f { width: 52px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2944 .buy { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov2944 .free { opacity: 0.45; text-decoration: line-through; }
        .ov2944 .pulse { animation: ov2944-p 3.2s ease-in-out infinite; }
        .ov2944 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2944-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2944 * { animation: none !important } }
      `}</style>
      <div className="row">
        {prices.map((p, i) => <div key={i} className={`f ${i === 0 ? 'buy pulse' : i <= 2 ? 'free' : ''}`}>{p}</div>)}
      </div>
      <div className="info">buy one fruit, the next ones come free; minimise the price paid</div>
    </div>
  )
}
