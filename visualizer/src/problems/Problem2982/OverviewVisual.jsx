export default function OverviewVisual() {
  const runs = [['a', 4], ['b', 2], ['a', 3], ['c', 1]]
  return (
    <div className="ov2982" role="img" aria-label="Count letter runs per letter and keep the longest run length that repeats at least three times, for a long string">
      <style>{`
        .ov2982 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2982 .row { display: flex; gap: 8px; align-items: flex-end; height: 90px; }
        .ov2982 .run { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .ov2982 .bar { width: 28px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; animation: ov2982-grow 4s ease-in-out infinite; }
        .ov2982 .good { background: color-mix(in srgb, var(--primary) 35%, transparent); border-color: var(--primary); }
        .ov2982 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2982-grow { 0%, 100% { opacity: 0.7 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2982 * { animation: none !important } }
      `}</style>
      <div className="row">
        {runs.map(([ch, len], i) => (
          <div key={i} className="run">
            <div className={`bar ${len >= 3 ? 'good' : ''}`} style={{ height: len * 14 }} />
            <span>{ch}×{len}</span>
          </div>
        ))}
      </div>
      <div className="info">runs of the same letter; keep the longest length that occurs at least three times</div>
    </div>
  )
}
