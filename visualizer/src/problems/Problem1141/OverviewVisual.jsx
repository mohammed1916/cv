export default function OverviewVisual() {
  const days = [['D1', 3], ['D2', 5], ['D3', 2]]
  return (
    <figure className="ov1141" aria-label="For each day in a 30-day window, count distinct users active that day">
      <style>{`
        .ov1141 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1141 .d { display: grid; grid-template-columns: 40px 1fr 28px; align-items: center; gap: 8px; font-size: 12px; }
        .ov1141 .users { display: flex; flex-wrap: wrap; gap: 3px; }
        .ov1141 .u { width: 12px; height: 12px; border-radius: 50%; background: var(--primary); animation: ov1141-pulse 3s ease-in-out infinite; }
        .ov1141 .u:nth-child(2n) { animation-delay: .4s; }
        @keyframes ov1141-pulse { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1141 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1141 .u { animation: none } }
      `}</style>
      {days.map(([d, n]) => (
        <div className="d" key={d}><span>{d}</span><div className="users">{Array.from({ length: n }, (_, i) => <span key={i} className="u" />)}</div><span>{n}</span></div>
      ))}
      <div className="note">each user is a dot once per day, however many actions they took</div>
    </figure>
  )
}
