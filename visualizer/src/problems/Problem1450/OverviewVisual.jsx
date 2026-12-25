export default function OverviewVisual() {
  return (
    <div className="ov1450" role="img" aria-label="A timeline of students with start and end times; those whose interval covers the query time are counted">
      <style>{`
        .ov1450 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1450 .s { fill: var(--surface2); stroke: var(--border); }
        .ov1450 .hit { fill: var(--primary); opacity: .55; animation: ov1450-hit 4s ease-in-out infinite; }
        .ov1450 .q { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 4 3; }
        .ov1450 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1450 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1450-hit { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1450 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line className="q" x1="170" y1="10" x2="170" y2="100" />
        {[[20,140,'A'],[100,200,'B'],[190,260,'C']].map(([s,e,n],i) => <g key={n}><rect className={i===1?'hit':'s'} x={s} y={18+i*26} width={e-s} height="18" rx="4" /><text x={s+6} y={27+i*26}>{n}</text></g>)}
        <text className="cap" x="14" y="122">Count students whose interval includes the query time.</text>
      </svg>
    </div>
  )
}
