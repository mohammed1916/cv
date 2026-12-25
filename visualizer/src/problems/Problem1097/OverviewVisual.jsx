export default function OverviewVisual() {
  const days = [
    { d: 'Day 1', players: 3, back: 2 },
    { d: 'Day 2', players: 2, back: 1 },
  ]
  return (
    <figure className="ov1097" aria-label="For each install date, count players and the share who came back the next day">
      <style>{`
        .ov1097 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1097 .day { display: grid; grid-template-columns: 56px 1fr 56px; align-items: center; gap: 8px; font-size: 13px; }
        .ov1097 .dots { display: flex; gap: 4px; }
        .ov1097 .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); }
        .ov1097 .dot.back { background: var(--primary); border-color: var(--primary); animation: ov1097-ret 3.4s ease-in-out infinite; }
        @keyframes ov1097-ret { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.3) } }
        .ov1097 .pct { text-align: right; font-variant-numeric: tabular-nums; }
        .ov1097 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1097 .dot.back { animation: none } }
      `}</style>
      {days.map(({ d, players, back }) => (
        <div className="day" key={d}>
          <span>{d}</span>
          <div className="dots">{Array.from({ length: players }, (_, i) => <span key={i} className={`dot${i < back ? ' back' : ''}`} />)}</div>
          <span className="pct">{Math.round((back / players) * 100)}%</span>
        </div>
      ))}
      <div className="note">filled dots came back the next day; the share is over all players that day</div>
    </figure>
  )
}
