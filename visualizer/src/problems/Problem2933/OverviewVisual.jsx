export default function OverviewVisual() {
  const log = [
    { who: 'E1', at: 0 }, { who: 'E1', at: 20 }, { who: 'E1', at: 40 },
    { who: 'E2', at: 5 }, { who: 'E2', at: 90 },
  ]
  return (
    <div className="ov2933" role="img" aria-label="Employees with three access times inside one hour window are flagged">
      <style>{`
        .ov2933 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2933 .axis { position: relative; width: 260px; height: 46px; border-bottom: 2px solid var(--border); }
        .ov2933 .win { position: absolute; top: 4px; height: 36px; width: 110px; border-radius: 6px; background: color-mix(in srgb, var(--primary) 20%, transparent); border: 1px solid var(--primary); animation: ov2933-slide 5s ease-in-out infinite; }
        .ov2933 .dot { position: absolute; bottom: 6px; width: 10px; height: 10px; border-radius: 50%; background: var(--text-dim); transform: translateX(-5px); }
        .ov2933 .hit { background: var(--primary); }
        .ov2933 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2933-slide { 0% { left: 0 } 100% { left: 150px } }
        @media (prefers-reduced-motion: reduce) { .ov2933 * { animation: none !important } }
      `}</style>
      <div className="axis">
        <div className="win" aria-hidden="true" />
        {log.map((e, i) => <span key={i} className={`dot ${i < 3 ? 'hit' : ''}`} style={{ left: 10 + e.at * 2.4 }} title={e.who} />)}
      </div>
      <div className="info">three or more accesses within a one-hour window</div>
    </div>
  )
}
