export default function OverviewVisual() {
  const vals = [1, 3, 2, 5, 4, 1]
  return (
    <div className="ov2951" role="img" aria-label="Peaks are positions strictly taller than both neighbours; they are listed by index">
      <style>{`
        .ov2951 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2951 .row { display: flex; gap: 8px; align-items: flex-end; height: 100px; }
        .ov2951 .b { width: 28px; text-align: center; border-radius: 4px 4px 0 0; background: var(--surface2); border: 1px solid var(--border); }
        .ov2951 .peak { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 30%, transparent); animation: ov2951-up 3.2s ease-in-out infinite; }
        .ov2951 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2951-up { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2951 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => {
          const peak = i > 0 && i < vals.length - 1 && v > vals[i - 1] && v > vals[i + 1]
          return <div key={i} style={{ height: v * 16 }} className={`b ${peak ? 'peak' : ''}`}>{v}</div>
        })}
      </div>
      <div className="info">ends are never peaks; return the peak indices</div>
    </div>
  )
}
