export default function OverviewVisual() {
  return (
    <div className="ov3047" role="img" aria-label="The largest square that fits inside the overlap of two rectangles, checked over every pair">
      <style>{`
        .ov3047 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3047 svg { overflow: visible; }
        .ov3047 .r1 { fill: color-mix(in srgb, #0ea5e9 14%, transparent); stroke: #0ea5e9; stroke-width: 2; }
        .ov3047 .r2 { fill: color-mix(in srgb, #f59e0b 14%, transparent); stroke: #f59e0b; stroke-width: 2; }
        .ov3047 .sq { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; animation: ov3047-s 4s ease-in-out infinite; }
        .ov3047 .info { color: var(--text-dim); }
        @keyframes ov3047-s { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3047 * { animation: none !important } }
      `}</style>
      <svg width="210" height="150" viewBox="0 0 210 150" role="presentation">
        <rect className="r1" x="20" y="20" width="120" height="90" />
        <rect className="r2" x="80" y="50" width="120" height="90" />
        <rect className="sq" x="80" y="50" width="60" height="60" />
      </svg>
      <div className="info">the overlap is a rectangle; its largest square side is the smaller side</div>
    </div>
  )
}
