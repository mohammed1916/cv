export default function OverviewVisual() {
  const pts = [[1, 2], [2, 1], [3, 3], [0, 0]]
  return (
    <div className="ov2978" role="img" aria-label="Points mirror across the diagonal; each point pairs with its swapped coordinates">
      <style>{`
        .ov2978 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2978 svg { overflow: visible; }
        .ov2978 .diag { stroke: var(--border); stroke-dasharray: 4 3; }
        .ov2978 .p { fill: var(--surface2); stroke: var(--border); }
        .ov2978 .m { fill: var(--primary); animation: ov2978-m 3.6s ease-in-out infinite; }
        .ov2978 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2978-m { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2978 * { animation: none !important } }
      `}</style>
      <svg width="170" height="170" viewBox="0 0 170 170" role="presentation">
        <line className="diag" x1="20" y1="150" x2="150" y2="20" />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle className={i < 2 ? 'm' : 'p'} cx={20 + x * 40} cy={150 - y * 40} r="5" />
          </g>
        ))}
      </svg>
      <div className="info">count pairs that mirror each other across the diagonal</div>
    </div>
  )
}
