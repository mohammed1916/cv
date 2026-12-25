export default function OverviewVisual() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const hit = 2
  return (
    <figure className="ov1185" aria-label="Find the weekday of a date by counting days from a known anchor">
      <style>{`
        .ov1185 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1185 .wk { display: flex; gap: 4px; }
        .ov1185 .d { width: 40px; padding: 6px 0; text-align: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov1185 .d.on { border-color: var(--primary); color: var(--primary); animation: ov1185-pulse 3s ease-in-out infinite; }
        @keyframes ov1185-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.08) } }
        .ov1185 .date { font-family: ui-monospace, monospace; font-size: 13px; color: var(--primary); }
        .ov1185 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1185 .d.on { animation: none } }
      `}</style>
      <div className="date">a date is placed on the calendar week</div>
      <div className="wk">{days.map((d, i) => <span key={d} className={`d${i === hit ? ' on' : ''}`}>{d}</span>)}</div>
      <div className="note">count the days from a known reference day, then take the remainder modulo seven</div>
    </figure>
  )
}
