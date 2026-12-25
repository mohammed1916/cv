export default function OverviewVisual() {
  const weeks = [['Week 1', 12], ['Week 2', 0], ['Week 3', 7], ['Week 4', 25]]
  return (
    <div className="ov2993" role="img" aria-label="Total the Friday purchases in each week of the month, listing only the weeks that have any">
      <style>{`
        .ov2993 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2993 .r { display: flex; gap: 10px; align-items: center; }
        .ov2993 .w { width: 64px; color: var(--text-dim); }
        .ov2993 .bar { height: 12px; background: var(--primary); border-radius: 3px; animation: ov2993-g 3.6s ease-in-out infinite; }
        .ov2993 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2993-g { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2993 * { animation: none !important } }
      `}</style>
      {weeks.filter(([, t]) => t > 0).map(([w, t]) => (
        <div key={w} className="r">
          <span className="w">{w}</span>
          <div className="bar" style={{ width: t * 4 }} />
          <span>{t}</span>
        </div>
      ))}
      <div className="info">November Fridays grouped by week; only Fridays with purchases count</div>
    </div>
  )
}
