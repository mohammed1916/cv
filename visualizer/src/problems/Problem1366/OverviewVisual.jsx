export default function OverviewVisual() {
  return (
    <div className="ov1366" role="img" aria-label="Ballots list teams in preference order; votes are tallied per position and teams are ranked by the tallies">
      <style>{`
        .ov1366 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1366 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1366 .top { fill: var(--primary); opacity: .6; animation: ov1366-rise 5s ease-in-out infinite; }
        .ov1366 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1366 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1366-rise { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @media (prefers-reduced-motion: reduce) { .ov1366 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {['XYZ','YZX','ZXY'].map((b,i) => <g key={i}><rect className="c" x="14" y={12+i*26} width="140" height="20" rx="4" /><text x="24" y={22+i*26}>ballot {i+1}: {b}</text></g>)}
        {['X','Y','Z'].map((t,i) => <g key={t}><rect className="top" x={176+i*46} y={100-[40,64,50][i]} width="38" height={[40,64,50][i]} rx="4" /><text x={190+i*46} y="116">{t}</text></g>)}
        <text className="cap" x="14" y="84">Rank by first-place votes, then the next places in order.</text>
      </svg>
    </div>
  )
}
