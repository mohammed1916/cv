export default function OverviewVisual() {
  const days = [[3, 5], [2, 4]]
  return (
    <div className="ov2931" role="img" aria-label="Each day buys one item from a row, and that day's price is multiplied by the day number">
      <style>{`
        .ov2931 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2931 .row { display: flex; gap: 6px; }
        .ov2931 .c { width: 52px; text-align: center; padding: 6px 0; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2931 .pick { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2931-hop 3.2s ease-in-out infinite; }
        .ov2931 .p2 { animation-delay: 1.2s; }
        .ov2931 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2931-hop { 0%, 100% { transform: translateY(0) } 40% { transform: translateY(-5px) } }
        @media (prefers-reduced-motion: reduce) { .ov2931 * { animation: none !important } }
      `}</style>
      {days.map((row, r) => (
        <div key={r} className="row">
          {row.map((p, i) => <div key={i} className={`c ${i === 1 ? 'pick' : ''} ${r === 1 ? 'p2' : ''}`}>{p}</div>)}
        </div>
      ))}
      <div className="info">the k-th purchase costs price × k; buy the cheapest left</div>
    </div>
  )
}
