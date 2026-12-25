export default function OverviewVisual() {
  const rects = [
    { w: 3, h: 4, label: 'A' },
    { w: 6, h: 2, label: 'B' },
    { w: 5, h: 5, label: 'C' },
  ]
  const diag = r => Math.sqrt(r.w * r.w + r.h * r.h)
  const best = rects.reduce((a, b) => (diag(b) > diag(a) ? b : a))
  return (
    <div className="ov3000" role="img" aria-label="Among rectangles, pick the one with the longest diagonal, breaking ties by the larger area">
      <style>{`
        .ov3000 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3000 .row { display: flex; gap: 14px; align-items: flex-end; height: 110px; }
        .ov3000 .r { border: 2px solid var(--border); background: var(--surface2); display: grid; place-items: center; font-size: 11px; position: relative; }
        .ov3000 .best { border-color: var(--primary); animation: ov3000-p 3.4s ease-in-out infinite; }
        .ov3000 .diag { position: absolute; inset: 0; pointer-events: none; }
        .ov3000 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3000-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3000 * { animation: none !important } }
      `}</style>
      <div className="row">
        {rects.map(r => (
          <div key={r.label} className={`r ${r === best ? 'best' : ''}`} style={{ width: r.w * 12, height: r.h * 12 }}>
            {r.label}<span>{diag(r).toFixed(1)}</span>
          </div>
        ))}
      </div>
      <div className="info">longest diagonal wins; a tie goes to the larger area</div>
    </div>
  )
}
