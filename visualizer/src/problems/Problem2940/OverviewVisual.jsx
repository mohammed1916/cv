export default function OverviewVisual() {
  const h = [4, 1, 6, 3, 8, 2]
  return (
    <div className="ov2940" role="img" aria-label="For a pair of buildings, find the first building to the right of both that is taller than both">
      <style>{`
        .ov2940 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2940 .row { display: flex; gap: 6px; align-items: flex-end; height: 110px; }
        .ov2940 .b { width: 26px; border-radius: 4px 4px 0 0; background: var(--surface2); border: 1px solid var(--border); text-align: center; padding-bottom: 2px; }
        .ov2940 .q { border-color: #0ea5e9; }
        .ov2940 .ans { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 25%, transparent); animation: ov2940-hit 3.6s ease-in-out infinite; }
        .ov2940 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2940-hit { 0%, 40% { opacity: 0.4 } 60%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2940 * { animation: none !important } }
      `}</style>
      <div className="row">
        {h.map((v, i) => <div key={i} style={{ height: v * 11 }} className={`b ${i === 1 || i === 3 ? 'q' : ''} ${i === 4 ? 'ans' : ''}`}>{v}</div>)}
      </div>
      <div className="info">query (blue): first building right of both, taller than both</div>
    </div>
  )
}
