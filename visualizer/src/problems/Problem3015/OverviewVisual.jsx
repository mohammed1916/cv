export default function OverviewVisual() {
  return (
    <div className="ov3015" role="img" aria-label="Houses sit on a street; one extra link shortens some routes, and each distance is counted over all pairs">
      <style>{`
        .ov3015 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3015 svg { overflow: visible; }
        .ov3015 .road { stroke: var(--border); stroke-width: 3; }
        .ov3015 .link { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 90; animation: ov3015-d 4s ease-in-out infinite; }
        .ov3015 .h { fill: var(--surface2); stroke: var(--border); }
        .ov3015 .info { color: var(--text-dim); }
        @keyframes ov3015-d { 0%, 20% { stroke-dashoffset: 90 } 60%, 100% { stroke-dashoffset: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov3015 * { animation: none !important } .ov3015 .link { stroke-dashoffset: 0 } }
      `}</style>
      <svg width="240" height="90" viewBox="0 0 240 90" role="presentation">
        <line className="road" x1="20" y1="60" x2="220" y2="60" />
        <path className="link" d="M 60 60 Q 140 -10 200 60" />
        {[20, 60, 100, 140, 180, 220].map((x, i) => <circle key={i} className="h" cx={x} cy={60} r="6" />)}
      </svg>
      <div className="info">one extra link: count pairs of houses at each distance</div>
    </div>
  )
}
