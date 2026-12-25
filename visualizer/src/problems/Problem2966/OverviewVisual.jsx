export default function OverviewVisual() {
  const sorted = [1, 2, 4, 7, 8, 9]
  const k = 3
  const triples = [[1, 2, 4], [7, 8, 9]]
  return (
    <div className="ov2966" role="img" aria-label="Sort the values and group them into triples whose spread stays within the limit">
      <style>{`
        .ov2966 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2966 .row { display: flex; gap: 8px; }
        .ov2966 .tri { display: flex; gap: 3px; padding: 4px 6px; border-radius: 8px; border: 1px solid var(--primary); animation: ov2966-in 3.6s ease-in-out infinite; }
        .ov2966 .tri:nth-child(2) { animation-delay: 1.2s; }
        .ov2966 .c { width: 24px; text-align: center; font-weight: 600; }
        .ov2966 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2966-in { 0%, 100% { opacity: 0.5 } 40%, 70% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2966 * { animation: none !important } }
      `}</style>
      <div className="row">
        {triples.map((t, i) => <div key={i} className="tri">{t.map(v => <span key={v} className="c">{v}</span>)}</div>)}
      </div>
      <div className="info">sorted, each triple spans at most {k}; no leftover values means success</div>
      <div className="row" style={{ color: 'var(--text-dim)' }}>{sorted.map(v => <span key={v} className="c">{v}</span>)}</div>
    </div>
  )
}
