export default function OverviewVisual() {
  const path = ['a', 'c', 'd']
  return (
    <div className="ov2976" role="img" aria-label="Convert letters through a graph of conversion costs, taking the cheapest route for each letter">
      <style>{`
        .ov2976 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2976 .row { display: flex; gap: 8px; align-items: center; }
        .ov2976 .l { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov2976 .on { border-color: var(--primary); color: var(--primary); animation: ov2976-hop 3s ease-in-out infinite; }
        .ov2976 .e { color: var(--text-dim); font-size: 12px; }
        .ov2976 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2976-hop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @media (prefers-reduced-motion: reduce) { .ov2976 * { animation: none !important } }
      `}</style>
      <div className="row">
        {path.map((c, i) => [
          <div key={c} className={`l ${i === 0 ? 'on' : ''}`}>{c}</div>,
          i < path.length - 1 ? <span key={`e${i}`} className="e">→ cost</span> : null,
        ])}
      </div>
      <div className="info">a letter can change through several steps; add up the costs</div>
    </div>
  )
}
