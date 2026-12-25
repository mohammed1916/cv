export default function OverviewVisual() {
  const sessions = [
    { at: 0, type: 'A' }, { at: 5, type: 'B' }, { at: 9, type: 'A' },
  ]
  return (
    <div className="ov3060" role="img" aria-label="Find users with two sessions of the same type no more than twelve hours apart">
      <style>{`
        .ov3060 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3060 .axis { position: relative; width: 260px; height: 50px; border-bottom: 2px solid var(--border); }
        .ov3060 .gap { position: absolute; top: 6px; height: 14px; border-radius: 6px; background: color-mix(in srgb, var(--primary) 30%, transparent); border: 1px solid var(--primary); animation: ov3060-g 4s ease-in-out infinite; }
        .ov3060 .d { position: absolute; bottom: -5px; width: 10px; height: 10px; border-radius: 50%; background: var(--text-dim); transform: translateX(-5px); }
        .ov3060 .A { background: var(--primary); }
        .ov3060 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3060-g { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3060 * { animation: none !important } }
      `}</style>
      <div className="axis">
        <div className="gap" style={{ left: 20, width: 150 }} aria-hidden="true" />
        {sessions.map((s, i) => <span key={i} className={`d ${s.type === 'A' ? 'A' : ''}`} style={{ left: 20 + s.at * 14 }} title={s.type} />)}
      </div>
      <div className="info">same type, gap at most 12 hours: keep those users</div>
    </div>
  )
}
