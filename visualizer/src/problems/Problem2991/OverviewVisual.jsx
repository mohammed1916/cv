export default function OverviewVisual() {
  const rows = [['Chile', 'Vina A', 95], ['Chile', 'Vina B', 88], ['Chile', 'Vina C', 80], ['Chile', 'Vina D', 60], ['Italy', 'Cant E', 91]]
  return (
    <div className="ov2991" role="img" aria-label="Within each country, rank wineries by total points and keep the top three">
      <style>{`
        .ov2991 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2991 .g { display: flex; flex-direction: column; gap: 4px; align-items: stretch; }
        .ov2991 .r { display: flex; gap: 8px; align-items: center; padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2991 .r b { min-width: 16px; color: var(--text-dim); }
        .ov2991 .top { border-color: var(--primary); animation: ov2991-t 3.4s ease-in-out infinite; }
        .ov2991 .out { color: var(--primary); }
        .ov2991 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2991-t { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2991 * { animation: none !important } }
      `}</style>
      <div className="g">
        {rows.map(([c, w, p], i) => <div key={w} className={`r ${i !== 3 ? 'top' : ''}`}><b>{i + 1}</b><span>{w}</span><span className="out">{p}</span><span className="info">{c}</span></div>)}
      </div>
      <div className="info">highlighted rows are the top three for their country</div>
    </div>
  )
}
