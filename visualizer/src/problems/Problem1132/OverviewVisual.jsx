export default function OverviewVisual() {
  const days = [['Mon', 3, 2], ['Tue', 4, 1]]
  return (
    <figure className="ov1132" aria-label="Compute each day's removal percentage, then average the days">
      <style>{`
        .ov1132 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1132 .d { display: grid; grid-template-columns: 40px 1fr 56px; align-items: center; gap: 8px; font-size: 13px; }
        .ov1132 .bar { height: 12px; border-radius: 6px; background: var(--surface2); overflow: hidden; }
        .ov1132 .bar i { display: block; height: 100%; background: var(--primary); animation: ov1132-fill 4s ease-in-out infinite; }
        @keyframes ov1132-fill { 0%, 100% { width: 0% } 50% { width: var(--w) } }
        .ov1132 .avg { font-weight: 700; color: var(--primary); }
        .ov1132 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1132 .bar i { animation: none } }
      `}</style>
      {days.map(([d, reported, removed]) => {
        const pct = Math.round((removed / reported) * 100)
        return (
          <div className="d" key={d}><span>{d}</span><div className="bar"><i style={{ '--w': `${pct}%`, width: `${pct}%` }} /></div><span>{pct}%</span></div>
        )
      })}
      <div className="avg">average of the daily percentages</div>
      <div className="note">removed posts divided by reported posts, one percentage per day</div>
    </figure>
  )
}
