export default function OverviewVisual() {
  const edges = [[0, 1, 2], [1, 2, 4], [1, 3, 6]]
  const pos = { 0: [30, 60], 1: [110, 60], 2: [190, 25], 3: [190, 95] }
  return (
    <div className="ov3067" role="img" aria-label="Count server pairs whose connecting path weight is divisible by the signal speed, looking at each branch from a centre server">
      <style>{`
        .ov3067 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3067 svg { overflow: visible; }
        .ov3067 .e { stroke: var(--border); stroke-width: 2; }
        .ov3067 .hot { stroke: var(--primary); stroke-width: 3; animation: ov3067-h 3.4s ease-in-out infinite; }
        .ov3067 .n { fill: var(--surface2); stroke: var(--border); }
        .ov3067 .t { fill: var(--text); text-anchor: middle; font-size: 10px; font-weight: 700; }
        .ov3067 .w { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        .ov3067 .info { color: var(--text-dim); }
        @keyframes ov3067-h { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3067 * { animation: none !important } }
      `}</style>
      <svg width="230" height="120" viewBox="0 0 230 120" role="presentation">
        {edges.map(([a, b, w], i) => (
          <g key={i}>
            <line className={`${i < 2 ? 'hot' : 'e'}`} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} />
            <text className="w" x={(pos[a][0] + pos[b][0]) / 2} y={(pos[a][1] + pos[b][1]) / 2 - 4}>{w}</text>
          </g>
        ))}
        {Object.entries(pos).map(([id, [x, y]]) => (
          <g key={id}>
            <circle className="n" cx={x} cy={y} r="11" />
            <text className="t" x={x} y={y + 3}>{id}</text>
          </g>
        ))}
      </svg>
      <div className="info">weights on the tree paths; count pairs whose total passes the divisibility test</div>
    </div>
  )
}
