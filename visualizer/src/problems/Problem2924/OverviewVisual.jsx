export default function OverviewVisual() {
  const edges = [['T1', 'T0'], ['T2', 'T0'], ['T2', 'T3'], ['T2', 'T1']]
  const names = ['T0', 'T1', 'T2', 'T3']
  const pos = { T0: [60, 40], T1: [30, 110], T2: [150, 110], T3: [190, 40] }
  const lost = new Set(edges.map(([, b]) => b))
  return (
    <div className="ov2924" role="img" aria-label="Edges point from stronger to weaker teams; the champion has no edge pointing at it">
      <style>{`
        .ov2924 { display: flex; flex-direction: column; align-items: center; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2924 svg { overflow: visible; }
        .ov2924 .e { stroke: var(--border); stroke-width: 2; marker-end: url(#ov2924-arr); }
        .ov2924 .n { fill: var(--surface2); stroke: var(--border); }
        .ov2924 .champ { fill: var(--primary); stroke: var(--primary); animation: ov2924-pulse 3s ease-in-out infinite; }
        .ov2924 .t { fill: var(--text); text-anchor: middle; font-size: 11px; }
        .ov2924 .info { color: var(--text-dim); margin-top: 6px; }
        @keyframes ov2924-pulse { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2924 * { animation: none !important } }
      `}</style>
      <svg width="230" height="150" viewBox="0 0 230 150" role="presentation">
        <defs>
          <marker id="ov2924-arr" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--border)" />
          </marker>
        </defs>
        {edges.map(([a, b]) => <line key={a + b} className="e" x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} />)}
        {names.map(n => {
          const champ = !lost.has(n)
          return (
            <g key={n}>
              <circle className={champ ? 'champ' : 'n'} cx={pos[n][0]} cy={pos[n][1]} r="16" />
              <text className="t" x={pos[n][0]} y={pos[n][1] + 4} fill={champ ? '#fff' : undefined}>{n}</text>
            </g>
          )
        })}
      </svg>
      <div className="info">the team no arrow points into is the answer</div>
    </div>
  )
}
