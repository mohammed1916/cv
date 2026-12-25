export default function OverviewVisual() {
  const fridays = [['Fri 3', 12], ['Fri 10', 0], ['Fri 17', 7], ['Fri 24', 25]]
  return (
    <div className="ov2994" role="img" aria-label="List every Friday in the month with its purchase total, including Fridays with no purchases">
      <style>{`
        .ov2994 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2994 .r { display: flex; gap: 10px; align-items: center; width: 220px; justify-content: space-between; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2994 .zero { border-style: dashed; color: var(--text-dim); animation: ov2994-z 3.6s ease-in-out infinite; }
        .ov2994 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2994-z { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2994 * { animation: none !important } }
      `}</style>
      {fridays.map(([d, t]) => (
        <div key={d} className={`r ${t === 0 ? 'zero' : ''}`}>
          <span>{d}</span>
          <strong>{t}</strong>
        </div>
      ))}
      <div className="info">a Friday with no purchases still appears, with total 0</div>
    </div>
  )
}
