export default function OverviewVisual() {
  const prices = [5, 1, 3, 2, 6, 4]
  return (
    <div className="ov2969" role="img" aria-label="Pay for a fruit to take the next ones free; choose the purchases with the lowest total, at larger scale">
      <style>{`
        .ov2969 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2969 .row { display: flex; gap: 6px; }
        .ov2969 .f { width: 40px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2969 .buy { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2969-b 3.6s ease-in-out infinite; }
        .ov2969 .b2 { animation-delay: 1.8s; }
        .ov2969 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2969-b { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2969 * { animation: none !important } }
      `}</style>
      <div className="row">
        {prices.map((p, i) => <div key={i} className={`f ${i === 0 || i === 3 ? 'buy' : ''} ${i === 3 ? 'b2' : ''}`}>{p}</div>)}
      </div>
      <div className="info">a bought fruit makes the next ones free; use a DP over positions</div>
    </div>
  )
}
