export default function OverviewVisual() {
  const calls = { Rome: [2, 2, 5, 9, 9, 9, 14], Oslo: [1, 4, 4] }
  return (
    <div className="ov2984" role="img" aria-label="For each city, find the hour with the most calls and report it">
      <style>{`
        .ov2984 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2984 .city { display: flex; gap: 2px; align-items: flex-end; height: 70px; }
        .ov2984 .col { width: 10px; background: var(--surface2); border: 1px solid var(--border); border-radius: 2px 2px 0 0; }
        .ov2984 .peak { background: var(--primary); border-color: var(--primary); animation: ov2984-p 3s ease-in-out infinite; }
        .ov2984 .row { display: flex; gap: 22px; }
        .ov2984 .info { color: var(--text-dim); }
        @keyframes ov2984-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2984 * { animation: none !important } }
      `}</style>
      <div className="row">
        {Object.entries(calls).map(([name, hours]) => {
          const counts = Array.from({ length: 15 }, (_, h) => hours.filter(x => x === h).length)
          const top = Math.max(...counts)
          return (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div className="city">{counts.map((c, h) => <div key={h} className={`col ${c === top ? 'peak' : ''}`} style={{ height: c * 16 + 2 }} />)}</div>
              <span>{name}</span>
            </div>
          )
        })}
      </div>
      <div className="info">the tallest hour bar per city is the answer</div>
    </div>
  )
}
