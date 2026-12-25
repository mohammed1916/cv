export default function OverviewVisual() {
  const h = [2, 0, 3, 1, 2]
  const water = [0, 2, 0, 1, 0]
  return (
    <div className="ov3061" role="img" aria-label="Rain fills the valleys between bars up to the lower of the tallest bars on each side">
      <style>{`
        .ov3061 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3061 .row { display: flex; gap: 4px; align-items: flex-end; height: 100px; }
        .ov3061 .col { width: 30px; display: flex; flex-direction: column-reverse; border: 1px solid var(--border); border-radius: 4px 4px 0 0; overflow: hidden; background: var(--surface2); }
        .ov3061 .bar { background: var(--text-dim); opacity: 0.55; }
        .ov3061 .wat { background: color-mix(in srgb, #0ea5e9 55%, transparent); animation: ov3061-w 4s ease-in-out infinite; }
        .ov3061 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3061-w { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3061 * { animation: none !important } }
      `}</style>
      <div className="row">
        {h.map((v, i) => (
          <div key={i} className="col" style={{ height: 14 * 5 }}>
            <div className="bar" style={{ height: v * 14 }} />
            <div className="wat" style={{ height: water[i] * 14 }} />
          </div>
        ))}
      </div>
      <div className="info">blue = trapped water; sum the water units</div>
    </div>
  )
}
