export default function OverviewVisual() {
  const counts = [[1, 6], [2, 8], [3, 4]]
  return (
    <div className="ov3017" role="img" aria-label="For a long street with one extra link, count house pairs at each distance using formulas instead of checking every pair">
      <style>{`
        .ov3017 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3017 .row { display: flex; gap: 6px; align-items: flex-end; height: 90px; }
        .ov3017 .col { display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .ov3017 .bar { width: 36px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; animation: ov3017-g 3.6s ease-in-out infinite; }
        .ov3017 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3017-g { 0%, 100% { background: var(--surface2) } 50% { background: color-mix(in srgb, var(--primary) 35%, transparent) } }
        @media (prefers-reduced-motion: reduce) { .ov3017 * { animation: none !important } }
      `}</style>
      <div className="row">
        {counts.map(([d, c], i) => (
          <div key={d} className="col">
            <div className="bar" style={{ height: c * 8, animationDelay: `${i * 0.4}s` }} />
            <span>dist {d}</span>
          </div>
        ))}
      </div>
      <div className="info">a bar per distance: fill each from a formula, not a brute-force scan</div>
    </div>
  )
}
