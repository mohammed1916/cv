export default function OverviewVisual() {
  const prices = [6, 3, 9, 4, 7]
  return (
    <div className="ov2898" role="img" aria-label="Chosen points share the same price minus index value, forming a straight line">
      <style>{`
        .ov2898 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2898 svg { overflow: visible; }
        .ov2898 .pt { fill: var(--surface2); stroke: var(--border); }
        .ov2898 .on { fill: var(--primary); stroke: var(--primary); animation: ov2898-on 4s ease-in-out infinite; }
        .ov2898 .line { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 220; animation: ov2898-draw 4s ease-in-out infinite; }
        @keyframes ov2898-on { 0%, 25% { opacity: 0.35 } 45%, 100% { opacity: 1 } }
        @keyframes ov2898-draw { 0%, 35% { stroke-dashoffset: 220 } 70%, 100% { stroke-dashoffset: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov2898 * { animation: none !important } .ov2898 .line { stroke-dashoffset: 0 } }
      `}</style>
      <svg width="240" height="130" viewBox="0 0 240 130" role="presentation">
        <line className="line" x1="20" y1="110" x2="220" y2="30" />
        {prices.map((p, i) => (
          <g key={i}>
            <circle className={i % 2 === 0 ? 'on' : 'pt'} cx={20 + i * 50} cy={110 - p * 8} r="6" />
            <text x={20 + i * 50} y={125} textAnchor="middle" fill="var(--text-dim)">{i}</text>
          </g>
        ))}
      </svg>
      <div style={{ color: 'var(--text-dim)' }}>points on one straight line score together</div>
    </div>
  )
}
