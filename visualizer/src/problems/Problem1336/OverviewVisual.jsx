export default function OverviewVisual() {
  return (
    <div className="ov1336" role="img" aria-label="Visits are grouped by visit id; each visit counts its transactions by amount, including zero-transaction visits">
      <style>{`
        .ov1336 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1336 .v { fill: var(--surface2); stroke: var(--border); }
        .ov1336 .t { fill: var(--primary); opacity: .6; animation: ov1336-tick 4s steps(1) infinite; opacity: 0; }
        .ov1336 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1336 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1336-tick { 0%,25% { opacity: 0; } 30%,100% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1336 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[0,1,2,3].map(i => <g key={i}><rect className="v" x={14+i*76} y="20" width="66" height="32" rx="5" /><text x={47+i*76} y="36">visit {i+1}</text></g>)}
        <rect className="t" x="14" y="62" width="66" height="18" rx="4" />
        <rect className="t" x="90" y="62" width="66" height="18" rx="4" style={{animationDelay:'.5s'}} />
        <text className="cap" x="14" y="106">Count transactions per visit, including visits with none.</text>
      </svg>
    </div>
  )
}
